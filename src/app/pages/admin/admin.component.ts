import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faUsers, faBasketball, faCalendarCheck, faStar, faArrowRight, faPlus, faEllipsis } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, FaIconComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  readonly faUsers = faUsers;
  readonly faBasketball = faBasketball;
  readonly faCalendarCheck = faCalendarCheck;
  readonly faStar = faStar;
  readonly faArrowRight = faArrowRight;
  readonly faPlus = faPlus;
  readonly faEllipsis = faEllipsis;
}
