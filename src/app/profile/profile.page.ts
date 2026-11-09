import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { 
  personCircleOutline, 
  logOutOutline, 
  musicalNotes,
  heartOutline,
  settingsOutline
} from 'ionicons/icons';
import { FavoritesService } from '../services/favorites.service';
import { SupabaseService } from '../services/supabase.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProfilePage implements OnInit {

  username: string = 'Guest';
  email: string = '';
  favoritesCount: number = 0;
  isLoading: boolean = false;
  isSupabaseConfigured: boolean = false;

  constructor(
    private router: Router,
    private favoritesService: FavoritesService,
    private supabaseService: SupabaseService
  ) {
    addIcons({ 
      personCircleOutline, 
      logOutOutline, 
      musicalNotes,
      heartOutline,
      settingsOutline
    });
    
    // Check if Supabase is configured
    this.isSupabaseConfigured = this.checkSupabaseConfigured();
  }

  ngOnInit() {
    this.loadUserData();
  }

  ionViewWillEnter() {
    this.loadUserData();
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

  async loadUserData() {
    this.isLoading = true;
    
    // Always load from localStorage first (set during login/register)
    this.loadFromLocalStorage();
    
    // If Supabase is configured, also try to get profile data
    if (this.isSupabaseConfigured && this.email) {
      await this.loadFromSupabase();
    }
    
    this.favoritesCount = this.favoritesService.getFavorites().length;
    this.isLoading = false;
  }

  async loadFromSupabase() {
    console.log('Loading from Supabase...');
    try {
      const session = await this.supabaseService.getSession();
      console.log('Current session:', session);
      
      if (session?.user) {
        // Use Supabase email if available, otherwise keep localStorage email
        this.email = session.user.email || this.email;
        
        const { data, error } = await this.supabaseService.getUserProfile(session.user.id);
        console.log('User profile data:', data);
        console.log('Profile error:', error);
        
        if (data && !error) {
          this.username = data.username || this.email.split('@')[0];
        } else {
          this.username = this.email.split('@')[0];
        }
      }
      // If no session, keep localStorage values
    } catch (error) {
      console.error('Error loading from Supabase:', error);
      // Keep localStorage values on error
    }
  }

  loadFromLocalStorage() {
    console.log('Loading from localStorage...');
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      this.username = currentUser;
      this.email = currentUser;
    } else {
      this.username = 'Guest';
      this.email = '';
    }
  }

  goToFavorites() {
    this.router.navigateByUrl('/tabs/favorites');
  }

  async logout() {
    // Always clear localStorage
    localStorage.removeItem('currentUser');
    
    if (this.isSupabaseConfigured) {
      try {
        const { error } = await this.supabaseService.signOut();
        if (!error) {
          this.router.navigateByUrl('/login');
        }
      } catch (error) {
        console.error('Supabase logout error:', error);
        this.router.navigateByUrl('/login');
      }
    } else {
      this.router.navigateByUrl('/login');
    }
  }
}
