import { Component, ViewChild } from '@angular/core';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { UserService } from '../services/user-service';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  @ViewChild('jobForm') jobForm!: NgForm;
  formData: any = {};

  constructor(private authService: AuthService) {}

  onSubmit() {
    this.formData = {...this.jobForm.value};
    console.log('Form submitted:', this.formData);

    // Reset the form with empty values
    this.jobForm.reset({
      email: '',
      password: ''
    });

    this.authService.login(this.jobForm.value.email, this.jobForm.value.password).subscribe({
      next: (token) => {
        console.log(token);
      },
      error: (error) => {
        console.log(error)
      }
    });

  }

}



