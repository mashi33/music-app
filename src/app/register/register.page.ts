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

    if (this.isSupabaseConfigured) {
      await this.registerWithSupabase(email, pass);
    } else {
      this.registerWithLocalStorage(email, pass);
    }
  }

  async registerWithSupabase(email: string, password: string) {
    try {
      const { data, error } = await this.supabaseService.signUp(email, password);

      this.isLoading = false;

      if (error) {
        this.errorMessage = error.message || 'Registration failed';
        return;
      }

      // Store in localStorage for immediate profile display
      localStorage.setItem('currentUser', email);
      
      // Successful registration
      this.router.navigateByUrl('/tabs/home');
    } catch (error) {
      console.error('Supabase registration error:', error);
      this.errorMessage = 'Registration failed. Please try again.';
      this.isLoading = false;
    }
  }

  registerWithLocalStorage(email: string, password: string) {
    // Fallback to localStorage for demo
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.find((u: any) => u.email === email);
    
    if (exists) {
      this.errorMessage = 'Email already exists';
      this.isLoading = false;
      return;
    }

    users.push({ email, password });
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', email);
    
    this.isLoading = false;
    this.router.navigateByUrl('/tabs/home');
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}
