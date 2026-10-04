import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { 
  heart, 
  heartOutline, 
  play, 
  pause, 
  personOutline, 
  happyOutline, 
  musicalNotesOutline, 
  timeOutline, 
  chevronForward , arrowBack
} from 'ionicons/icons';
import { Song } from '../../models/song.model';
import { FavoritesService } from '../services/favorites.service';
import { Subscription } from 'rxjs';
import songsData from '../../data/songs.json';   // ← same as songs-list

@Component({
  selector: 'app-song-detail',
  templateUrl: './song-detail.page.html',
  styleUrls: ['./song-detail.page.scss'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SongDetailPage implements OnInit, OnDestroy {

  song: Song | null = null;
  relatedSongs: Song[] = [];
  isPlaying: boolean = false;
  isFavorite: boolean = false;
  audio: HTMLAudioElement | null = null;

  filterMood: string | null = null;
  filterInstrument: string | null = null;

  currentTime: number = 0;
duration: number = 0;
progress: number = 0;          // 0 – 100
private timeUpdateInterval: any;

  private paramSub!: Subscription;
  private querySub!: Subscription;

  private allSongs: Song[] = songsData as Song[];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private favoritesService: FavoritesService,
    private cdr: ChangeDetectorRef,
    private location: Location
  ) {
    addIcons({ 
      heart, 
      heartOutline, 
      play, 
      pause, 
      personOutline, 
      happyOutline, 
      musicalNotesOutline, 
      timeOutline, 
      chevronForward,
      arrowBack 
    });
  }

  goBack() {
    // Previous page එකට යනවා
    this.location.back();
  }

  ngOnInit() {
    // Read the song ID
    this.paramSub = this.route.paramMap.subscribe(params => {
      const songId = Number(params.get('id'));
      if (songId) {
        this.loadSong(songId);
      }
    });

    // Read the filter (mood / instrument)
    this.querySub = this.route.queryParams.subscribe(q => {
      this.filterMood = q['mood'] || null;
      this.filterInstrument = q['instrument'] || null;

      // Re-filter related songs if we already have a song
      if (this.song) {
        this.updateRelatedSongs();
      }
    });
  }

  loadSong(id: number) {
    // Stop previous audio
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
      this.isPlaying = false;
    }

    this.song = this.allSongs.find(s => s.id === id) || null;

    if (this.song) {
      this.isFavorite = this.favoritesService.isFavorite(this.song.id);
      this.updateRelatedSongs();
    } else {
      this.relatedSongs = [];
    }
  }

  updateRelatedSongs() {
    if (!this.song) {
      this.relatedSongs = [];
      return;
    }

    this.relatedSongs = this.allSongs.filter(s => {
      if (s.id === this.song!.id) return false;

      const matchMood = this.filterMood ? s.mood === this.filterMood : true;
      const matchInst = this.filterInstrument ? s.instrument === this.filterInstrument : true;

      return matchMood && matchInst;
    });
  }

togglePlay() {
  if (!this.song) return;

  if (this.isPlaying) {
    this.audio?.pause();
    this.isPlaying = false;
    this.clearTimeUpdate();
    this.cdr.detectChanges();          // ← මේක එකතු කරන්න
  } else {
    if (!this.audio) {
      this.audio = new Audio(this.song.filePath);

      this.audio.addEventListener('loadedmetadata', () => {
        this.duration = this.audio!.duration;
        this.cdr.detectChanges();
      });

      this.audio.addEventListener('ended', () => {
        this.isPlaying = false;
        this.currentTime = 0;
        this.progress = 0;
        this.clearTimeUpdate();
        this.cdr.detectChanges();      // ← මේක එකතු කරන්න
      });
    }

    this.audio.play().then(() => {
      this.isPlaying = true;
      this.startTimeUpdate();
      this.cdr.detectChanges();        // ← මේක ඉතාම වැදගත්
    }).catch(err => {
      console.error('Error playing audio:', err);
    });
  }
}

startTimeUpdate() {
  this.clearTimeUpdate();
  this.timeUpdateInterval = setInterval(() => {
    if (this.audio && this.isPlaying) {
      this.currentTime = this.audio.currentTime;
      this.progress = (this.audio.currentTime / this.audio.duration) * 100 || 0;
      this.cdr.detectChanges();        // ← progress bar එකත් smooth වෙන්න
    }
  }, 200);
}

clearTimeUpdate() {
  if (this.timeUpdateInterval) {
    clearInterval(this.timeUpdateInterval);
    this.timeUpdateInterval = null;
  }
}

// Progress bar එක click කළාම seek කරන්න
seek(event: any) {
  if (!this.audio || !this.duration) return;

  const value = event.detail.value; // 0 – 100
  const newTime = (value / 100) * this.duration;
  this.audio.currentTime = newTime;
  this.currentTime = newTime;
  this.progress = value;
}

// කාලය format කරන්න (3:24 වගේ)
formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

  toggleFavorite() {
    if (!this.song) return;
    this.favoritesService.toggleFavorite(this.song);
    this.isFavorite = this.favoritesService.isFavorite(this.song.id);
  }

  viewSong(related: Song) {
    const queryParams: any = {};
    if (this.filterMood) queryParams.mood = this.filterMood;
    if (this.filterInstrument) queryParams.instrument = this.filterInstrument;

    this.router.navigate(['/song-detail', related.id], { queryParams });
  }

  getMoodEmoji(mood: string): string {
    const map: any = { Happy: '😊', Sad: '😢', Chill: '🍃', Focus: '🎯' };
    return map[mood] || '🎵';
  }

  getInstrumentEmoji(instrument: string): string {
    const map: any = { Guitar: '🎸', Piano: '🎹', Flute: '🪈', Violin: '🎻' };
    return map[instrument] || '🎵';
  }

 ngOnDestroy() {
  this.clearTimeUpdate();
  if (this.paramSub) this.paramSub.unsubscribe();
  if (this.querySub) this.querySub.unsubscribe();
  if (this.audio) {
    this.audio.pause();
    this.audio = null;
  }
}
}