import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, retry, tap, throwError } from 'rxjs';
import { BookModel } from '../models/book.model';
import { IssueModel } from '../models/issue.model';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private booksSubject = new BehaviorSubject<any[]>([]);
  books$ = this.booksSubject.asObservable();
  private baseUrl = 'http://localhost:3001/books';  /**Method to fetch book */
  private http = inject(HttpClient);


  loadBooks(): Observable<BookModel[]> {
    return this.http.get<BookModel[]>(`http://localhost:3001/api/books/detailed`).pipe(
      tap(
        (books) => {
          console.log("Books", books);
          this.booksSubject.next([...books]);
        }
      )
    );
  }


  loadBooksById(id: string): Observable<BookModel[]> {
    return this.http.get<BookModel[]>(`http://localhost:3001/api/books/detailed/${id}`).pipe(
      tap(
        (book) => {
          console.log("Books", book);
          this.booksSubject.next([book]);
        }
      )
    );
  }


  refresh() {
    this.loadBooks().subscribe({ error: () => this.booksSubject.next([]) });
  }


  createBook(bookData: any): Observable<any> {
    return this.http.post('http://localhost:3001/api/books/create', bookData);
  }

  issueBook(bookId: number): Observable<any> {
    const url = 'http://localhost:3001/api/issues';
    const body = { bookId }; // The backend extracts this from req.body
    return this.http.post(url, body);
  }

  private rootApiUrl = 'http://localhost:3001/api';

  loadMyIssuedBooks(): Observable<any> {
    const url = `${this.rootApiUrl}/issues`;

    return this.http.get<any[]>(url).pipe(
      tap((issuedData) => {
        // If your UI uses the async pipe on book$, update the subject here
        // We map the data to match the "BookModel" structure if necessary
        const mappedBooks = issuedData.map(item => item.book);
        this.booksSubject.next(mappedBooks);
      })
    );
  }

  // displayIssuedBooks(bookId: string): Observable<BookModel[]> {
  //   const url = `${this.rootApiUrl}/book/${bookId}`;
  //   return this.http.get<any[]>(url).pipe(
  //     tap(issues => this.booksSubject.next(issues))
  //   );
  // }
  // In book-service.ts
  displayIssuedBooks(bookId: string): Observable<IssueModel[]> {
    return this.http.get<IssueModel[]>(`${this.rootApiUrl}/issues/book/${bookId}`).pipe(
      tap((issues) => {
        this.booksSubject.next(issues);
      })
    );
  }
  loadAllIssues(): Observable<IssueModel[]> {
    return this.http.get<IssueModel[]>(`${this.rootApiUrl}/issues`).pipe(
      tap(data => console.log('Global Issues Data:', data)),
      catchError(err => {
        console.error('Failed to load all issues', err);
        return throwError(() => err);
      })
    );
  }
  searchByText(searchText: string) {
    const url = 'http://localhost:3001/api/books/search';
    return this.http.get<BookModel[]>(url, { params: { q: searchText } });
  }

  filterbyCategory(filterCategory: string): Observable<BookModel[]> {
    const url = `http://localhost:3001/api/books/category/${filterCategory}`;
    return this.http.get<BookModel[]>(url);
  }

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>('http://localhost:3001/api/books/categories/list');
  }

  returnBookById(id: string): Observable<any> {
    const url = `${this.rootApiUrl}/issues/${id}/return`;
    return this.http.put<any>(url, {});
  }

  renewBookById(id: string): Observable<any> {
    const url = `${this.rootApiUrl}/issues/${id}/renew`;
    return this.http.put<any>(url, {});
  }




}
