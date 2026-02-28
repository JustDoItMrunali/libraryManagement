import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  authService = inject(AuthService);
  router = inject(Router);
  userObj = {
    username: '',
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };

  register() {
    if (this.userObj.password !== this.userObj.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Destructure to remove confirmPassword and keep the rest
    const { confirmPassword, ...payload } = this.userObj;

    console.log("Sending to server:", payload); // Verify this in your console!

    this.authService.register(payload).subscribe({
      next: (res) => {
        alert("Registration Successful!");
        this.router.navigateByUrl('/login');
      },
      error: (err) => {
        // This will show you exactly WHY the server said 400
        console.log("Server error details:", err.error);
        alert("Registration failed: " + (err.error.message || "Validation Error"));
      }
    });
  }

}
