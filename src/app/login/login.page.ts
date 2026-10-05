import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { musicalNotes, personOutline, lockClosedOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginPage {
  username: string = '';
  password: string = '';
  showPassword: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router) {
    addIcons({ musicalNotes, personOutline, lockClosedOutline, eyeOutline, eyeOffOutline });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onUsernameInput(event: any) {
    this.username = event.target?.value || event.detail?.value || '';
  }

  onPasswordInput(event: any) {
    this.password = event.target?.value || event.detail?.value || '';
  }

  login() {
    this.errorMessage = '';

    const user = this.username?.trim();
    const pass = this.password?.trim();

    if (!user || !pass) {
      this.errorMessage = 'Please fill all fields';
      return;
    }

    // Get all registered users
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Find matching user
    const foundUser = users.find((u: any) => u.username === user && u.password === pass);

    if (!foundUser) {
      this.errorMessage = 'Invalid username or password';
      return;
    }

    // Set current logged in user
    localStorage.setItem('currentUser', user);

    // Go to Home
    this.router.navigateByUrl('/tabs/home');
  }

  goToRegister() {
    this.router.navigateByUrl('/register');
  }
}