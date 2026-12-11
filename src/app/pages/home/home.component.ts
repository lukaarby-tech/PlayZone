import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faFutbol, faBasketball, faTableTennisPaddleBall, faVolleyball, faArrowRight, faCircleCheck, faPeopleGroup, faTrophy } from '@fortawesome/free-solid-svg-icons';
import { SearchFilterComponent } from '../../components/search-filter/search-filter.component';
import { CourtCardComponent } from '../../components/court-card/court-card.component';
import { ReviewCardComponent } from '../../components/review-card/review-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MatButtonModule, FaIconComponent, SearchFilterComponent, CourtCardComponent, ReviewCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  readonly faFutbol = faFutbol;
  readonly faBasketball = faBasketball;
  readonly faTableTennisPaddleBall = faTableTennisPaddleBall;
  readonly faVolleyball = faVolleyball;
  readonly faArrowRight = faArrowRight;
  readonly faCircleCheck = faCircleCheck;
  readonly faPeopleGroup = faPeopleGroup;
  readonly faTrophy = faTrophy;
}
