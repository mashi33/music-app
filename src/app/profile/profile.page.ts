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
  cameraOutline,
  chevronForward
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
      cameraOutline,
      chevronForward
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
    
    // Always load from localStorage first
    this.loadFromLocalStorage();
    
    // If Supabase is configured, also try to get profile data
    if (this.isSupabaseConfigured && this.email) {
      await this.loadFromSupabase();
    }
    
    this.favoritesCount = this.favoritesService.getFavorites().length;
    this.isLoading = false;
  }

  async loadFromSupabase() {
    try {
      const session = await this.supabaseService.getSession();
      
      if (session?.user) {
        this.email = session.user.email || this.email;
        
        const { data, error } = await this.supabaseService.getUserProfile(session.user.id);
        
        // if username not in localStorage only get from Supabase
        const savedUsername = localStorage.getItem('username');
        if (!savedUsername && data && !error) {
          this.username = data.username || this.email.split('@')[0];
          localStorage.setItem('username', this.username);
        }
      }
    } catch (error) {
      console.error('Error loading from Supabase:', error);
    }
    
    // LocalStorage give priority to username if it is exists in localdatabase
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
      this.username = savedUsername;
    }
  }

  loadFromLocalStorage() {
    const currentUser = localStorage.getItem('currentUser');
    const savedUsername = localStorage.getItem('username');
    
    if (currentUser) {
      this.email = currentUser;
      // if has saved username use it, if not first part of the email 
      this.username = savedUsername || currentUser.split('@')[0];
    } else {
      this.username = 'Guest';
      this.email = '';
    }
    
    this.profilePicture = localStorage.getItem('profilePicture') || '';
  }

  enableEditMode() {
    this.isEditMode = true;
    this.editUsername = this.username === this.email ? '' : this.username;
    this.tempProfilePicture = this.profilePicture;
  }

  cancelEdit() {
    this.isEditMode = false;
    this.editUsername = '';
    this.tempProfilePicture = '';
  }

  saveProfile() {
    // if enter new name save it
    if (this.editUsername && this.editUsername.trim() !== '') {
      this.username = this.editUsername.trim();
      localStorage.setItem('username', this.username);
    }
    
    this.profilePicture = this.tempProfilePicture;
    localStorage.setItem('profilePicture', this.profilePicture);
    
    this.isEditMode = false;
    this.tempProfilePicture = '';
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.tempProfilePicture = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeProfilePicture() {
    this.tempProfilePicture = '';
  }

  goToFavorites() {
    this.router.navigateByUrl('/tabs/favorites');
  }

  async logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('username');
    localStorage.removeItem('profilePicture');
    
    this.tempProfilePicture = '';
    
    if (this.isSupabaseConfigured) {
      try {
        await this.supabaseService.signOut();
      } catch (error) {
        console.error('Supabase logout error:', error);
      }
    }
    this.router.navigateByUrl('/login');
  }
}