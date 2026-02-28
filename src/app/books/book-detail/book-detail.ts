import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { BookModel } from '../../models/book.model';
import { BookService } from '../book-service';
import { AsyncPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-book-detail',
  imports: [DatePipe, RouterLink, AsyncPipe],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail implements OnInit {
  private route = inject(ActivatedRoute); //to read the url
  private bookServices = inject(BookService);
  books: any;
  book$!: Observable<BookModel[]>;

  ngOnInit() {
    //getting id from url path
    this.book$ = this.bookServices.books$;
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.bookServices.loadBooksById(id).subscribe({
        next: (data) => this.books = [data],
        error: (Err) => console.log(Err)
      })
    }
  }
}
