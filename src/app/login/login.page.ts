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
  isSupabaseConfigured: boolean = false;

  constructor(
    private router: Router,
    private supabaseService: SupabaseService
  ) {
    addIcons({ musicalNotes, personOutline, lockClosedOutline, eyeOutline, eyeOffOutline });
    this.isSupabaseConfigured = this.checkSupabaseConfigured();
  }

  checkSupabaseConfigured(): boolean {
    try {
      const env = (window as any).environment || {};
      return env.supabase?.url && 
             env.supabase.url !== 'YOUR_SUPABASE_URL' &&
             env.supabase?.key && 
             env.supabase.key !== 'YOUR_SUPABASE_ANON_KEY';
    } catch {
      return false;
    }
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

    if (this.isSupabaseConfigured) {
      await this.loginWithSupabase(email, pass);
    } else {
      this.loginWithLocalStorage(email, pass);
    }
  }

  async loginWithSupabase(email: string, password: string) {
    try {
      const { data, error } = await this.supabaseService.signIn(email, password);

      this.isLoading = false;

      if (error) {
        this.errorMessage = error.message || 'Login failed';
        return;
      }

      // Store in localStorage for immediate profile display
      localStorage.setItem('currentUser', email);
      
      // Successful login
      this.router.navigateByUrl('/tabs/home');
    } catch (error) {
      console.error('Supabase login error:', error);
      this.errorMessage = 'Login failed. Please try again.';
      this.isLoading = false;
    }
  }

  loginWithLocalStorage(email: string, password: string) {
    // Fallback to localStorage for demo
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);

    if (!foundUser) {
      this.errorMessage = 'Invalid email or password';
      this.isLoading = false;
      return;
    }

    localStorage.setItem('currentUser', foundUser.email);
    this.isLoading = false;
    this.router.navigateByUrl('/tabs/home');
  }

  goToRegister() {
    this.router.navigateByUrl('/register');
  }
}
