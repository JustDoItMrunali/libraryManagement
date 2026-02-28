// src/app/books/books.routes.ts
import { Routes } from '@angular/router';

export const BOOK_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./book-list/book-list').then(m => m.BookList)
    },
    {
        // This :id MUST match what you send in the routerLink
        path: ':id',
        loadComponent: () => import('./book-detail/book-detail').then(m => m.BookDetail)
    }
];