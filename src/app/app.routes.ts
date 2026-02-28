import { Routes } from '@angular/router';
import { authGuard } from './auth/guard/auth/auth-guard';
import { librarianGuard } from './auth/guard/librarian/librarian-guard';
import { MyBooks } from './my-books/my-books/my-books';

export const routes: Routes = [
    { path: '', redirectTo: 'books', pathMatch: 'full' },
    {
        path: 'books',
        loadComponent: () => import('./books/book-list/book-list').then(m => m.BookList)
    },
    {
        path: 'auth',
        children: [
            {
                path: 'login',
                loadComponent: () => import('./auth/login/login').then(m => m.Login)
            }
        ]
    },
    {
        path: 'librarian',
        canActivate: [authGuard, librarianGuard], // Both run in order
        loadChildren: () => import('./librarian/librarian.routes').then(m => m.LIBRARIAN_ROUTES)
    },
    {
        path:'view-issued',
        canActivate:[authGuard],
        component:MyBooks
    },
    { path: '**', redirectTo: 'books' }
];
