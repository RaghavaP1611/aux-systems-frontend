import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  visionTitle: string = 'Vision';
  visionText: string =
    'Aux Systems aims to be a trusted, dependable IT resourcing and solutions partner. Our vision is to help organizations and individuals reach their potential through the right technology talent and services.';

  missionTitle: string = 'Mission';
  missionText: string =
    'Our mission is to provide excellent staffing solutions and technology services with a high level of customer satisfaction. We help our clients address business needs, uncover new opportunities and support their long-term goals.';
}
