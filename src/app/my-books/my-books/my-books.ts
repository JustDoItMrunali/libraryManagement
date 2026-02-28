// import { Component, inject, OnInit } from '@angular/core';
// import { Observable } from 'rxjs';
// import { BookService } from '../../books/book-service';
// import { CommonModule, DatePipe } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { HttpClient } from '@angular/common/http';
// import { Fine } from '../fine';

// @Component({
//   selector: 'app-my-books',
//   imports: [DatePipe, CommonModule, FormsModule],
//   templateUrl: './my-books.html',
//   styleUrl: './my-books.css',
// })
// export class MyBooks implements OnInit {
//   private bookService = inject(BookService);
//   private http = inject(HttpClient);

//   issuedBooks$!: Observable<any[]>;

//   ngOnInit(): void {
//     this.issuedBooks$ = this.bookService.loadMyIssuedBooks();
//     const userData = JSON.parse(localStorage.getItem('currentUser') || '{}');
//     if (userData.id) {
//       this.loadUserFines(userData.id);
//     }
//   }
//   finesList: any[] = []; // Fix: Separate variable for fines data

//   loadUserFines(userId: number) {
//     Fine.getMyFines(this.http, userId).subscribe({
//       next: (res) => {
//         console.log('Fines loaded:', res);
//         // You can store this in a variable to show totals in the UI
//         this.finesList = res.issuesWithFines;
//       },
//       error: (err) => console.error('Fine fetch failed:', err)
//     });
//   }

//   // Wrapper for the template to use the static Fine logic
//   getStatus(item: any) {
//     return Fine.getStatusClass(item);
//   }
//   onReturn(bookId: string) {
//     if (confirm('Are you sure you want to return this book?')) {
//       this.bookService.returnBookById(bookId).subscribe({
//         next: (res) => {
//           let msg = res.message;
//           if (res.hasFine) {
//             msg += `\nA fine of $${res.fine} has been recorded.`;
//           }
//           alert(msg);
//           this.bookService.refresh();
//         },
//         error: (err) => alert(err.error?.error || 'Return failed')
//       });
//     }
//   }

//   onRenew(issueId: string) {
//     this.bookService.renewBookById(issueId).subscribe({
//       next: (res) => {
//         alert(`${res.message}. New due date: ${new Date(res.newDueDate).toLocaleDateString()}`);
//         this.issuedBooks$ = this.bookService.loadMyIssuedBooks();
//       },
//       error: (err) => alert(err.error?.error || 'Renewal failed')
//     });
//   }
// }

import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { BookService } from '../../books/book-service';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Fine } from '../fine';
import { HighlightDirective } from '../../shared/highlight.directive';
import { RoleDirective } from '../../shared/role.directive';

@Component({
  selector: 'app-my-books',
  standalone: true,
  imports: [DatePipe, CommonModule, FormsModule, HighlightDirective, RoleDirective  ],
  templateUrl: './my-books.html',
  styleUrl: './my-books.css',
})
export class MyBooks implements OnInit {
  private bookService = inject(BookService);
  private http = inject(HttpClient);

  issuedBooks$!: Observable<any[]>;
  finesList: any[] = [];

  ngOnInit(): void {
    this.refreshData();
  }

  refreshData() {
    this.issuedBooks$ = this.bookService.loadMyIssuedBooks();
    const userData = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (userData.id) {
      this.loadUserFines(userData.id);
    }
  }

  loadUserFines(userId: number) {
    Fine.getMyFines(this.http, userId).subscribe({
      next: (res) => {
        this.finesList = res.issuesWithFines || [];
      },
      error: (err) => console.error('Fine fetch failed:', err)
    });
  }

  // Helper to find fine amount for a card
  getFineForIssue(issueId: any): number {
    const fineRecord = this.finesList.find(f => f.issueId === issueId);
    return fineRecord ? fineRecord.fineAmount : 0;
  }

  // Helper to check if fine is paid
  isFinePaid(issueId: any): boolean {
    const fineRecord = this.finesList.find(f => f.issueId === issueId);
    return fineRecord ? fineRecord.finePaid : false;
  }

  getStatus(item: any) {
    return Fine.getStatusClass(item);
  }

  onPayFine(issueId: number) {
    Fine.payFine(this.http, issueId).subscribe({
      next: () => {
        alert('Payment Successful!');
        this.refreshData();
      },
      error: (err) => alert('Payment failed: ' + (err.error?.error || 'Unknown error'))
    });
  }

  onReturn(bookId: string) {
    if (confirm('Are you sure you want to return this book?')) {
      this.bookService.returnBookById(bookId).subscribe({
        next: (res) => {
          alert(res.message + (res.hasFine ? `\nFine: $${res.fine}` : ''));
          this.refreshData();
        },
        error: (err) => alert(err.error?.error || 'Return failed')
      });
    }
  }

  onRenew(issueId: string) {
    this.bookService.renewBookById(issueId).subscribe({
      next: (res) => {
        alert(`Renewed! New due date: ${new Date(res.newDueDate).toLocaleDateString()}`);
        this.refreshData();
      },
      error: (err) => alert(err.error?.error || 'Renewal failed')
    });
  }
}