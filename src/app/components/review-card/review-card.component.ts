import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faStar, faQuoteLeft } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-review-card',
  standalone: true,
  imports: [MatCardModule, FaIconComponent],
  templateUrl: './review-card.component.html',
  styleUrl: './review-card.component.css'
})
export class ReviewCardComponent {
  @Input() name = 'Uporabnik';
  @Input() court = 'Športno igrišče';
  @Input() date = 'November 2026';
  @Input() comment = 'Odlična izkušnja. Igrišče je bilo urejeno in pripravljeno za igro.';
  @Input() initials = 'UP';
  readonly faStar = faStar;
  readonly faQuoteLeft = faQuoteLeft;
}
