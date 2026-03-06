import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  // form fields
  name: string = '';
  email: string = '';
  mobile: string = '';
  message: string = '';

  // status flags / messages
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  private apiUrl = 'http://localhost:8000';  // FastAPI backend

  constructor(private http: HttpClient) {}

  onSubmit(form: NgForm) {
    if (form.invalid) {
      this.errorMessage = 'Please fill in the required fields.';
      this.successMessage = '';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const payload = {
      name: this.name,
      email: this.email,
      mobile: this.mobile,
      message: this.message
    };

    this.http.post(`${this.apiUrl}/contact`, payload).subscribe({
      next: (response: any) => {
        console.log('Contact sent successfully:', response);
        this.successMessage = 'Your message has been sent successfully.';
        this.errorMessage = '';
        form.resetForm();   // clear form
      },
      error: (err) => {
        console.error('Error sending contact:', err);
        this.errorMessage = 'Something went wrong. Please try again later.';
        this.successMessage = '';
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }

  onClear(form: NgForm) {
    form.resetForm();
    this.successMessage = '';
    this.errorMessage = '';
  }
}
