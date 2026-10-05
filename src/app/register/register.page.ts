import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { musicalNotes, personOutline, lockClosedOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RegisterPage {
  username: string = '';
  password: string = '';
  confirmPassword: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router) {
    addIcons({ musicalNotes, personOutline, lockClosedOutline, eyeOutline, eyeOffOutline });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onUsernameInput(event: any) {
    this.username = event.target?.value || event.detail?.value || '';
  }

  onPasswordInput(event: any) {
    this.password = event.target?.value || event.detail?.value || '';
  }

  onConfirmPasswordInput(event: any) {
    this.confirmPassword = event.target?.value || event.detail?.value || '';
  }

  register() {
    this.errorMessage = '';

    const user = this.username?.trim();
    const pass = this.password?.trim();
    const confirm = this.confirmPassword?.trim();

    if (!user || !pass || !confirm) {
      this.errorMessage = 'Please fill all fields';
      return;
    }

    if (pass !== confirm) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    if (pass.length < 4) {
      this.errorMessage = 'Password must be at least 4 characters';
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if username already exists
    const exists = users.find((u: any) => u.username === user);
    if (exists) {
      this.errorMessage = 'Username already exists';
      return;
    }

    // Add new user
    users.push({
      username: user,
      password: pass
    });

    localStorage.setItem('users', JSON.stringify(users));

    // Set current logged in user
    localStorage.setItem('currentUser', user);

    // Go to Home
    this.router.navigateByUrl('/tabs/home');
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}