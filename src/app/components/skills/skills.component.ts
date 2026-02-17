import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../card/card.component';

interface Skill {
  title: string;
  description: string;
  icon?: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, CardComponent],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'role': 'region',
    'aria-label': 'Skills section'
  }
})
export class SkillsComponent {
  skills: Skill[] = [
    {
      title: 'Angular',
      description: 'Modern SPA development with Angular framework and best practices',
      icon: '⚡'
    },
    {
      title: 'Tailwind CSS',
      description: 'Utility-first CSS framework for responsive and beautiful designs',
      icon: '🎨'
    },
    {
      title: 'TypeScript',
      description: 'Strongly typed JavaScript for scalable and maintainable code',
      icon: '📝'
    },
    {
      title: 'Responsive Design',
      description: 'Mobile-first approach ensuring great experience on all devices',
      icon: '📱'
    },
    {
      title: 'Accessibility (a11y)',
      description: 'WCAG compliant design ensuring inclusive experiences for all users',
      icon: '♿'
    },
    {
      title: 'Web Performance',
      description: 'Optimizing applications for speed and excellent user experience',
      icon: '⚙️'
    }
  ];
}
