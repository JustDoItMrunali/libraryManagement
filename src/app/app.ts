import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookList } from "./books/book-list/book-list";
import { Navbar } from "./shared/navbar/navbar";
import { LoadingSpinner } from "./shared/loading-spinner/loading-spinner";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BookList, Navbar, LoadingSpinner],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('libraryManagement');
}
