import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  authService = inject(AuthService);
  router = inject(Router);
  //match the backend server
  loginObj = {
    username: '',
    password: ''
  }
  onLogin() {
    this.authService.login(this.loginObj).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        this.router.navigateByUrl('/user-dashboard');
      },
      error: (err) => {
        alert("Login Failed: " + (err.error.message || "Invalid Credentials"));
      }
    })
  }
}
