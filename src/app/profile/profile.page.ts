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
  favoritesCount: number = 0;

  constructor(
    private router: Router,
    private favoritesService: FavoritesService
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

  loadUserData() {
    const currentUser = localStorage.getItem('currentUser');
    this.username = currentUser || 'Guest';
    this.favoritesCount = this.favoritesService.getFavorites().length;
  }

  goToFavorites() {
    this.router.navigateByUrl('/tabs/favorites');
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigateByUrl('/login');
  }
}