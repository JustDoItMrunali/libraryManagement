import { Routes } from '@angular/router';

export const LIBRARIAN_ROUTES: Routes = [
    {
        path: 'add-book',
        loadComponent: () =>
            import('./manage-books/book-form/book-form').then(m => m.BookForm)
    },
    {
        // This is the "Global" view (used by Navbar)
        path: 'view-issued',
        loadComponent: () => import('./manage-books/book-list-admin/book-list-admin').then(m => m.BookListAdmin)
    },
    {
        // This is the "Specific Book" view (used by buttons on cards)
        path: 'view-issued/:id',
        loadComponent: () => import('./manage-books/book-list-admin/book-list-admin').then(m => m.BookListAdmin)
    }
];