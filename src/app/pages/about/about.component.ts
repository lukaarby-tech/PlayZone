import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faLocationDot, faClock, faPeopleGroup, faFutbol, faArrowRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, MatButtonModule, FaIconComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  readonly faLocationDot = faLocationDot;
  readonly faClock = faClock;
  readonly faPeopleGroup = faPeopleGroup;
  readonly faFutbol = faFutbol;
  readonly faArrowRight = faArrowRight;
}
