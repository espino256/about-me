import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'role': 'region',
    'aria-label': 'Hero section'
  }
})
export class HeroComponent {
  name = 'Menguis John L';
  title = 'Frontend Developer | Angular & Tailwind Enthusiast';
  imageUrl = 'assets/john.jpg';
  imageAlt = 'Profile photo of Menguis John L';
}
