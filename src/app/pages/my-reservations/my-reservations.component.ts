import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCalendarDays, faClock, faLocationDot, faCircleCheck, faArrowRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-my-reservations',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, FaIconComponent],
  templateUrl: './my-reservations.component.html',
  styleUrl: './my-reservations.component.css'
})
export class MyReservationsComponent {
  readonly faCalendarDays = faCalendarDays;
  readonly faClock = faClock;
  readonly faLocationDot = faLocationDot;
  readonly faCircleCheck = faCircleCheck;
  readonly faArrowRight = faArrowRight;
}
