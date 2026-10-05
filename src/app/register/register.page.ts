import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { musicalNotes, personOutline, lockClosedOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { SupabaseService } from '../services/supabase.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RegisterPage {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private router: Router,
    private supabaseService: SupabaseService
  ) {
    addIcons({ musicalNotes, personOutline, lockClosedOutline, eyeOutline, eyeOffOutline });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onEmailInput(event: any) {
    this.email = event.target?.value || event.detail?.value || '';
  }

  onPasswordInput(event: any) {
    this.password = event.target?.value || event.detail?.value || '';
  }

  onConfirmPasswordInput(event: any) {
    this.confirmPassword = event.target?.value || event.detail?.value || '';
  }

  async register() {
    this.errorMessage = '';
    this.isLoading = true;

    const email = this.email?.trim();
    const pass = this.password?.trim();
    const confirm = this.confirmPassword?.trim();

    if (!email || !pass || !confirm) {
      this.errorMessage = 'Please fill all fields';
      this.isLoading = false;
      return;
    }

    if (pass !== confirm) {
      this.errorMessage = 'Passwords do not match';
      this.isLoading = false;
      return;
    }

    if (pass.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters';
      this.isLoading = false;
      return;
    }

    try {
      const { data, error } = await this.supabaseService.signUp(email, pass);
      this.isLoading = false;

      if (error) {
        this.errorMessage = error.message || 'Registration failed';
        return;
      }

      this.router.navigateByUrl('/tabs/home');
    } catch (err: any) {
      this.isLoading = false;
      this.errorMessage = err.message || 'Registration failed';
    }
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}