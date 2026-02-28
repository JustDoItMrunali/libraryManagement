import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../../books/book-service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-book-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm {
  private bookService = inject(BookService);
  router = inject(Router);
  bookObj = {
    title: '',
    author: '',
    body: '',
    category: '',
    publisher: '',
    publishedDate: '', // Use string for date input binding
    totalCopies: 0,
    availableCopies: 0,
    issuedCopies: 0,
    position: '',
    addedDate: new Date().toISOString().split('T')[0], // Defaults to today
    addedBy: localStorage.getItem('username') || 'admin' // Auto-fill from login
  }



  onAddBooks() {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to add this book to the collection?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#5d4037",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, add book!"
    }).then((result) => {
      if (result.isConfirmed) {
        // ONLY call the service if the user confirmed
        this.bookService.createBook(this.bookObj).subscribe({
          next: (res) => {
            Swal.fire({
              title: "Added!",
              text: "Your book has been added successfully.",
              icon: "success"
            });
            this.bookService.refresh(); // Refresh the list
            this.router.navigate(['/book-list']); // Optional: Redirect
          },
          error: (err) => {
            console.error("Server error:", err.error);
            Swal.fire("Error", err.error?.error || "Failed to add book", "error");
          }
        });
      }
    });
  }
}
