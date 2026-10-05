import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { musicalNotes, personOutline, lockClosedOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { SupabaseService } from '../services/supabase.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginPage {
  email: string = '';
  password: string = '';
  showPassword: boolean = false;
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

  onEmailInput(event: any) {
    this.email = event.target?.value || event.detail?.value || '';
  }

  onPasswordInput(event: any) {
    this.password = event.target?.value || event.detail?.value || '';
  }

  async login() {
    this.errorMessage = '';
    this.isLoading = true;

    const email = this.email?.trim();
    const pass = this.password?.trim();

    if (!email || !pass) {
      this.errorMessage = 'Please fill all fields';
      this.isLoading = false;
      return;
    }

    try {
      const { data, error } = await this.supabaseService.signIn(email, pass);
      this.isLoading = false;

      if (error) {
        this.errorMessage = error.message || 'Login failed';
        return;
      }

      this.router.navigateByUrl('/tabs/home');
    } catch (err: any) {
      this.isLoading = false;
      this.errorMessage = err.message || 'Login failed';
    }
  }

  goToRegister() {
    this.router.navigateByUrl('/register');
  }
}