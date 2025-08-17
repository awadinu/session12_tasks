import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})


export class Signup {

  selectedFileName: string = '';
  selectedFile: File | null = null;
  passwordMismatch: boolean = false;
  error: string = '';

  constructor(private authService: AuthService) {}



  @ViewChild('signUpForm') signUpForm!: NgForm;

  onFileSelected(e: Event){
    const input = e.target as HTMLInputElement;

    this.selectedFile = input.files?.[0] || null;

    this.selectedFileName = this.selectedFile?.name || '';
  }


  onSubmit(){

    if(this.signUpForm.invalid){
      console.log('Form is invalid');
      return;
    }
      

      const {name, password, confirmPassword, email} = this.signUpForm.value;

      if(password !== confirmPassword){
        this.passwordMismatch = true;
        return;
      
    }

    const fd = new FormData();
    fd.append('name', name);
    fd.append('email', email);
    fd.append('password', password);
    if(this.selectedFile){
      fd.append('photo', this.selectedFile, this.selectedFile.name);
    }

    this.authService.signup(fd).subscribe({
      next: (response) => {
        console.log('Signup successful:', response);
        this.signUpForm.reset();
        this.selectedFileName = '';
        this.selectedFile = null;
        
      },
      error: (err) => {
        console.error('Signup failed:', err);
      }

  });
}
}
