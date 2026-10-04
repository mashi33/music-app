import { Injectable } from '@angular/core';
import { Song } from '../../models/song.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private favoritesKey = 'favoriteSongs';

  constructor() {}

  getFavorites(): Song[] {
    const favorites = localStorage.getItem(this.favoritesKey);
    return favorites ? JSON.parse(favorites) : [];
  }

  addFavorite(song: Song): void {
    const favorites = this.getFavorites();
    if (!this.isFavorite(song.id)) {
      favorites.push(song);
      localStorage.setItem(this.favoritesKey, JSON.stringify(favorites));
    }
  }

  removeFavorite(songId: number): void {
    const favorites = this.getFavorites();
    const updatedFavorites = favorites.filter(song => song.id !== songId);
    localStorage.setItem(this.favoritesKey, JSON.stringify(updatedFavorites));
  }

  isFavorite(songId: number): boolean {
    const favorites = this.getFavorites();
    return favorites.some(song => song.id === songId);
  }

  toggleFavorite(song: Song): void {
    if (this.isFavorite(song.id)) {
      this.removeFavorite(song.id);
    } else {
      this.addFavorite(song);
    }
  }
}
