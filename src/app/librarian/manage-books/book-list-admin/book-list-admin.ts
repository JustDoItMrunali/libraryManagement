import { Component, inject, OnInit } from '@angular/core';
import { BookService } from '../../../books/book-service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Fine } from '../../../my-books/fine';
import { IssueModel } from '../../../models/issue.model';
@Component({
  selector: 'app-book-list-admin',
  imports: [CommonModule],
  templateUrl: './book-list-admin.html',
  styleUrl: './book-list-admin.css',
})
export class BookListAdmin implements OnInit {
  private bookService = inject(BookService);
  private route = inject(ActivatedRoute);
  book$!: Observable<IssueModel[]>;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      // We assign the Observable directly to the HTTP call
      this.book$ = this.bookService.displayIssuedBooks(id);
    } else {
      // For the global librarian view
      this.book$ = this.bookService.loadAllIssues();
    }
  }

  getStatus(item: any): string {
    return Fine.getStatusClass(item);
  }
}
