import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faStar, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { ReviewCardComponent } from '../../components/review-card/review-card.component';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [RouterLink, MatButtonModule, FaIconComponent, ReviewCardComponent],
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.css'
})
export class ReviewsComponent {
  readonly faStar = faStar;
  readonly faArrowRight = faArrowRight;
}
