import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { addIcons } from 'ionicons';
import { home, heartOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: true,
  imports: [RouterOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TabsPage {
  currentTab: string = 'home';

  constructor(private router: Router) {
    addIcons({ home, heartOutline, personOutline });
  }

  navigateTo(tab: string) {
    this.currentTab = tab;
    this.router.navigateByUrl(`/tabs/${tab}`);
  }
}