import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCalendarDays, faClock, faLocationDot, faCircleInfo } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [FormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, FaIconComponent],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css'
})
export class ReservationComponent {
  readonly faCalendarDays = faCalendarDays;
  readonly faClock = faClock;
  readonly faLocationDot = faLocationDot;
  readonly faCircleInfo = faCircleInfo;
}
