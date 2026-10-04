import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { 
  musicalNotes, 
  happyOutline, 
  heartOutline, 
  searchOutline, 
  playCircle, 
  search,
  musicalNotesOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HomePage implements OnInit {

  selectedMood: string | null = null;
  selectedInstrument: string | null = null;

  constructor(private router: Router) {
    addIcons({ 
      musicalNotes, 
      happyOutline, 
      heartOutline, 
      searchOutline, 
      playCircle, 
      search,
      musicalNotesOutline
    });
  }

  ngOnInit() {}

  findSongs() {
    const queryParams: any = {};

    if (this.selectedMood) {
      queryParams.mood = this.selectedMood;
    }
    if (this.selectedInstrument) {
      queryParams.instrument = this.selectedInstrument;
    }

    console.log('Sending params →', queryParams);
    this.router.navigate(['/songs-list'], { queryParams });
  }

  selectMood(mood: string) {
    this.selectedMood = mood;
  }

  selectInstrument(instrument: string) {
    this.selectedInstrument = instrument;
  }

  onMoodChange(event: any) {
    this.selectedMood = event.detail.value || null;
  }

  onInstrumentChange(event: any) {
    this.selectedInstrument = event.detail.value || null;
  }
}