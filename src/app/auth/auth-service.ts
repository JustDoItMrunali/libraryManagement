import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import User from '../models/user.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:3001/api/auth';

  private userSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  currentUser$ = this.userSubject.asObservable();

  private http = inject(HttpClient);
  register(userData: Partial<User>): Observable<{ token: string; user: User }> {
    return this.http.post<{ token: string; user: User }>(`${this.baseUrl}/register`, userData).pipe(
      tap(res => this.handleAuth(res))
    );
  }

  login(credentials: any): Observable<{ token: string; user: User }> {

    return this.http.post<{ token: string; user: User }>(`${this.baseUrl}/login`, credentials).pipe(
      tap(res => this.handleAuth(res))
    );
  }
  
  private handleAuth(response: { token: string; user: User }) {
    localStorage.setItem('token', response.token);
    localStorage.setItem('currentUser', JSON.stringify(response.user));

    // 1. Set the role FIRST
    if (response.user.role) {
      localStorage.setItem('role', response.user.role);
    }

    // 2. Then emit the user (this triggers the Navbar to show the links)
    this.userSubject.next(response.user);
  }


  private getUserFromStorage(): User | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    this.userSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getRole() {
    return localStorage.getItem('role');
  }

  setRole(role: string) {
    localStorage.setItem('role', role);
  }
}
