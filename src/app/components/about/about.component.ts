import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'role': 'region',
    'aria-label': 'About section'
  }
})
export class AboutComponent {
  bio = `I am a passionate web developer who enjoys building responsive and
         accessible web applications using Angular and Tailwind CSS.
         I love clean UI design and modern frontend development.
         With a focus on user experience and code quality, I strive to create
         digital solutions that are both beautiful and functional.`;
}
