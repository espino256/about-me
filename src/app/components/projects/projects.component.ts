import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../card/card.component';

interface Project {
  title: string;
  description: string;
  technologies?: string;
  icon?: string;
  image: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, CardComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'role': 'region',
    'aria-label': 'Projects section'
  }
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Personal Portfolio Website',
      description: 'A responsive personal website built with Angular and Tailwind CSS. Features dark mode, mobile navigation, and accessibility best practices.',
      technologies: 'Angular 21, Tailwind CSS, TypeScript',
      icon: '🌐',
      image: 'assets/portfolio.jpg'
    },
    {
      title: 'Queue Ticket Management API',
      description: 'A RESTful API using Express and TypeScript for managing ticket queues. Includes real-time updates and comprehensive error handling.',
      technologies: 'Express, TypeScript, Node.js',
      icon: '📋',
      image: 'assets/apitickets.jpg'
    },
    {
      title: 'MiniShop E-commerce Platform',
      description: 'Full-featured e-commerce application with product catalog, shopping cart, and secure checkout process.',
      technologies: 'Angular, Tailwind CSS, Firebase',
      icon: '🛒',
      image: 'assets/minishop.jpg'
    },
    {
      title: 'Task Management Dashboard',
      description: 'Collaborative task management system with real-time updates, team collaboration features, and custom workflows.',
      technologies: 'Angular, RxJS, Bootstrap',
      icon: '✅',
      image: 'assets/taskmanagamentdash.jpg'
    }
  ];
}
