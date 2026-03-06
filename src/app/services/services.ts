import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  title: string;
  paragraphs: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  services: Service[] = [
    {
      title: 'Consulting Services',
      paragraphs: [
        'We provide IT services for a wide range of industries, using the full spectrum of computing platforms.',
        'Our team analyzes your processes and business goals and then designs solutions that fit your environment.',
        'Technology can create competitive advantage, but people are still the most important part of any enterprise.',
        'IT leaders must plan how to organize and support their teams so they are ready for new challenges and trends.'
      ]
    },
    {
      title: 'Development Planning',
      paragraphs: [
        'We help you plan for the long-term evolution of your applications and platforms.',
        'Our approach combines business analysis, software engineering practices and project management.',
        'We focus on modern software development methods to deliver reliable, maintainable solutions.',
        'The goal is to keep you moving toward your future roadmap instead of reacting to short-term issues only.'
      ]
    },
    {
      title: 'Training',
      paragraphs: [
        'We help clients stay current with the latest technologies and tools in the market.',
        'Our customized training programs are designed around your team’s existing skills and project needs.',
        'Experienced trainers with strong industry background guide your team through real-world scenarios.'
      ]
    },
    {
      title: 'Staffing',
      paragraphs: [
        'We provide skilled resources to support corporate clients across different locations.',
        'Engagements can be tailored as full-time, contract, or contract-to-hire based on your needs.',
        'The focus is on matching the right talent to the right role so projects can move forward smoothly.'
      ]
    }
  ];
}
