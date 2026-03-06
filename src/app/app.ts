// src/app/app.ts
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NavbarComponent } from './navbar/navbar';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FormsModule,
    NgIf
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentYear: number = new Date().getFullYear();

  // login/signup fields
  loginEmail = '';
  loginPassword = '';
  isLoggingIn = false;
  loginError: string | null = null;
  loggedInUserEmail: string | null = null;

  constructor(private auth: AuthService) {}

  onLogin(): void{


    if (!this.loginEmail || !this.loginPassword) {
      this.loginError = 'Please enter email and password.';
      return;
    }

    this.isLoggingIn = true;
    this.loginError = null;

    this.auth.login({
      email: this.loginEmail,
      password: this.loginPassword,
    })
    .subscribe({
      next: () => {
        this.auth.getCurrentUser().subscribe({
            next: (user) => {
              this.loggedInUserEmail = user.email;
              this.isLoggingIn = false;
      },
      error: (err) => {
        console.error('Login error:', err);
        this.isLoggingIn = false;
        this.loginError = 'Login failed. Please check your credentials.';
      },
    });
  },
  error: (err) => {
          console.error('Login failed', err);
          this.loginError = 'Invalid email or password.';
          this.isLoggingIn = false;
        },
      });
  }

  onSignup(): void {

    if (!this.loginEmail || !this.loginPassword) {
      this.loginError = 'Please enter email and password to sign up.';
      return;
    }

    this.isLoggingIn = true;
    this.loginError = null;

    this.auth.signup({
      email: this.loginEmail,
      full_name: this.loginEmail.split('@')[0],
      password: this.loginPassword,
    }).subscribe({
      next: () => {
        this.isLoggingIn = false;
        this.loginError = 'Signup successful. You can now log in.';
      },
      error: (err) => {
        console.error('Signup error:', err);
        this.isLoggingIn = false;
        this.loginError = err?.error?.detail || 'Signup failed.';
      }
    });
  }
}
