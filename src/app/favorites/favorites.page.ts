import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { heart, heartOutline, searchOutline, trashOutline } from 'ionicons/icons';
import { Song } from '../../models/song.model';
import { FavoritesService } from '../services/favorites.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FavoritesPage implements OnInit {
  favoriteSongs: Song[] = [];
  filteredSongs: Song[] = [];
  searchQuery: string = '';

  constructor(
    private router: Router,
    private favoritesService: FavoritesService
  ) {
    addIcons({ heart, heartOutline, searchOutline, trashOutline });
  }

  ngOnInit() {
    this.loadFavorites();
  }

  loadFavorites() {
    this.favoriteSongs = this.favoritesService.getFavorites() as Song[];
    this.filteredSongs = [...this.favoriteSongs];
  }

  onSearchChange(event: any) {
    this.searchQuery = event.detail.value || '';
    this.filterFavorites();
  }

  filterFavorites() {
    if (!this.searchQuery) {
      this.filteredSongs = [...this.favoriteSongs];
    } else {
      const searchLower = this.searchQuery.toLowerCase();
      this.filteredSongs = this.favoriteSongs.filter(song => 
        song.title.toLowerCase().includes(searchLower) ||
        song.artist?.toLowerCase().includes(searchLower) ||
        song.mood.toLowerCase().includes(searchLower) ||
        song.instrument.toLowerCase().includes(searchLower)
      );
    }
  }

  viewSong(song: Song) {
    this.router.navigate(['/song-detail', song.id]);
  }

  removeFavorite(song: Song) {
    this.favoritesService.removeFavorite(song.id);
    this.loadFavorites();
  }

  getMoodEmoji(mood: string): string {
    const moodEmojis: { [key: string]: string } = {
      'Happy': '😊',
      'Sad': '😢',
      'Chill': '😌',
      'Focus': '🎯',
      'Workout': '💪'
    };
    return moodEmojis[mood] || '🎵';
  }

  getInstrumentEmoji(instrument: string): string {
    const instrumentEmojis: { [key: string]: string } = {
      'Piano': '🎹',
      'Guitar': '🎸',
      'Flute': '🪈',
      'Violin': '🎻',
      'Drums': '🥁'
    };
    return instrumentEmojis[instrument] || '🎵';
  }
}
