import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Song } from '../../models/song.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private favorites$ = new BehaviorSubject<Song[]>(this.getFavorites());

  private getStorageKey(): string {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? `favorites_${currentUser}` : 'favorites_guest';
  }

  getFavorites(): Song[] {
    const data = localStorage.getItem(this.getStorageKey());
    return data ? JSON.parse(data) : [];
  }

  getFavoritesObservable() {
    return this.favorites$.asObservable();
  }

  isFavorite(songId: number): boolean {
    return this.getFavorites().some(song => song.id === songId);
  }

  toggleFavorite(song: Song): void {
    let favorites = this.getFavorites();
    const index = favorites.findIndex(s => s.id === song.id);

    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(song);
    }

    localStorage.setItem(this.getStorageKey(), JSON.stringify(favorites));
    this.favorites$.next(favorites);
  }

  // මේ method එක අඩු වෙලා තිබුණා
  removeFavorite(songId: number): void {
    let favorites = this.getFavorites();
    favorites = favorites.filter(song => song.id !== songId);

    localStorage.setItem(this.getStorageKey(), JSON.stringify(favorites));
    this.favorites$.next(favorites);
  }

  refresh() {
    this.favorites$.next(this.getFavorites());
  }
}