import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  aboutTitle: string = 'About Us';

  aboutParagraphs: string[] = [
    `Aux Systems, Inc. is a provider of value-added IT resourcing services to Fortune 500 companies. 
    We focus on helping clients achieve their business objectives with state-of-the-art technologies 
    and solutions. Our teams listen carefully to client requirements and design services that help 
    them deliver value to their customers and business partners.`,

    `Our success is based on long-term partnerships with our clients. We aim to act as a trusted 
    technology and business solutions partner who contributes directly to their strategic goals. 
    By combining industry knowledge, business process expertise and an understanding of emerging 
    technologies, we work with clients to plan, implement and support effective solutions.`
  ];

  expertiseTitle: string = 'Expertise Technologies';

  expertiseItems: string[] = [
    'Database Design / Database Administration.',
    'Network Administration.',
    'Web-based applications.',
    'Cloud applications.',
    'Data transforming tools (ETL).',
    'Quality Assurance.',
    'Project Management / Business Analysis.',
    'Data warehousing and reporting.',
    'Business Intelligence.',
    'QA and user experience testing.',
    'Supply chain management.',
    'Systems / requirements analysis.',
    'Cellular communications.',
    'Relational Database Management Systems.',
    'Applications & Structures.',
    'Management Information Systems.',
    'Programming languages.'
  ];
}
