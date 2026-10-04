import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { searchOutline, chevronForward, musicalNotesOutline, arrowBack } from 'ionicons/icons';
import songsData from '../../data/songs.json';
import { Song } from '../../models/song.model';

@Component({
  selector: 'app-songs-list',
  templateUrl: './songs-list.page.html',
  styleUrls: ['./songs-list.page.scss'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SongsListPage implements OnInit {

  selectedMood: string | null = null;
  selectedInstrument: string | null = null;
  filteredSongs: Song[] = [];
  allSongs: Song[] = songsData as Song[];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location
  ) {
    addIcons({ searchOutline, chevronForward, musicalNotesOutline, arrowBack });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.selectedMood = params['mood'] || null;
      this.selectedInstrument = params['instrument'] || null;
      this.filterSongs();
    });
  }

  goBack() {
    // Previous page එකට යනවා
    this.location.back();
  }

  filterSongs() {
    this.filteredSongs = this.allSongs.filter(song => {
      const matchMood = this.selectedMood ? song.mood === this.selectedMood : true;
      const matchInst = this.selectedInstrument ? song.instrument === this.selectedInstrument : true;
      return matchMood && matchInst;
    });
  }

  viewSong(song: Song) {
    const queryParams: any = {};

    if (this.selectedMood) {
      queryParams.mood = this.selectedMood;
    }
    if (this.selectedInstrument) {
      queryParams.instrument = this.selectedInstrument;
    }

    this.router.navigate(['/song-detail', song.id], { queryParams });
  }

  getMoodEmoji(mood: string | null): string {
    if (!mood) return '🎵';
    const map: any = {
      Happy: '😊',
      Sad: '😢',
      Chill: '🍃',
      Focus: '🎯'
    };
    return map[mood] || '🎵';
  }

  getInstrumentEmoji(instrument: string | null): string {
    if (!instrument) return '🎵';
    const map: any = {
      Guitar: '🎸',
      Piano: '🎹',
      Flute: '🪈',
      Violin: '🎻'
    };
    return map[instrument] || '🎵';
  }
}