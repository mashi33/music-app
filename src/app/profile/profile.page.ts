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
  }

  ngOnInit() {
    this.loadUserData();
  }

  ionViewWillEnter() {
    this.loadUserData();
  }

  async loadUserData() {
    this.isLoading = true;
    const user = await this.supabaseService.getCurrentUser();
    
    if (user) {
      this.email = user.email || '';
      // Get user profile from database
      const { data } = await this.supabaseService.getUserProfile(user.id);
      if (data) {
        this.username = data.username || this.email.split('@')[0];
      } else {
        this.username = this.email.split('@')[0];
      }
    } else {
      this.username = 'Guest';
      this.email = '';
    }
    
    this.favoritesCount = this.favoritesService.getFavorites().length;
    this.isLoading = false;
  }

  goToFavorites() {
    this.router.navigateByUrl('/tabs/favorites');
  }

  async logout() {
    const { error } = await this.supabaseService.signOut();
    if (!error) {
      this.router.navigateByUrl('/login');
    }
  }
}