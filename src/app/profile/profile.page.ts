import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { 
  personCircleOutline, 
  logOutOutline, 
  musicalNotes,
  heartOutline,
  settingsOutline,
  createOutline,
  closeCircleOutline,
  cameraOutline
} from 'ionicons/icons';
import { FavoritesService } from '../services/favorites.service';
import { SupabaseService } from '../services/supabase.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProfilePage implements OnInit {

  username: string = 'Guest';
  email: string = '';
  favoritesCount: number = 0;
  isLoading: boolean = false;
  isSupabaseConfigured: boolean = false;
  
  // Edit mode
  isEditMode: boolean = false;
  editUsername: string = '';
  editEmail: string = '';
  
  // Profile picture
  profilePicture: string = '';
  tempProfilePicture: string = ''; // Temporary preview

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
      settingsOutline,
      createOutline,
      closeCircleOutline,
      cameraOutline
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
    const savedUsername = localStorage.getItem('username');
    
    if (currentUser) {
      this.email = currentUser;
      this.username = savedUsername || currentUser;
    } else {
      this.username = 'Guest';
      this.email = '';
    }
    
    // Load profile picture from localStorage
    this.profilePicture = localStorage.getItem('profilePicture') || '';
  }

  enableEditMode() {
    this.isEditMode = true;
    this.editUsername = this.username;
    this.editEmail = this.email;
    this.tempProfilePicture = this.profilePicture; // Copy current picture
  }

  cancelEdit() {
    this.isEditMode = false;
    this.editUsername = '';
    this.editEmail = '';
    this.tempProfilePicture = ''; // Clear temporary
  }

  saveProfile() {
    if (!this.editUsername?.trim()) {
      return;
    }

    this.username = this.editUsername.trim();
    this.email = this.editEmail?.trim() || this.email;
    this.profilePicture = this.tempProfilePicture; // Apply temporary picture
    
    // Save to localStorage
    localStorage.setItem('currentUser', this.email);
    localStorage.setItem('username', this.username);
    localStorage.setItem('profilePicture', this.profilePicture);
    
    this.isEditMode = false;
    this.tempProfilePicture = '';
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.tempProfilePicture = e.target.result; // Save to temporary
      };
      reader.readAsDataURL(file);
    }
  }

  removeProfilePicture() {
    this.tempProfilePicture = ''; // Clear temporary only
  }

  goToFavorites() {
    this.router.navigateByUrl('/tabs/favorites');
  }

  async logout() {
    // Always clear localStorage
    localStorage.removeItem('currentUser');
    localStorage.removeItem('username');
    localStorage.removeItem('profilePicture');
    
    // Clear local variables
    this.tempProfilePicture = '';
    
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
