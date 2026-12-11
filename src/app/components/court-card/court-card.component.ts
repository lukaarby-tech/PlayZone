import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faFutbol, faStar, faLocationDot, faArrowRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-court-card',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, FaIconComponent],
  templateUrl: './court-card.component.html',
  styleUrl: './court-card.component.css'
})
export class CourtCardComponent {
  @Input() title = 'Športno igrišče';
  @Input() sport = 'Nogomet';
  @Input() location = 'Ptuj';
  @Input() price = '28 €';
  @Input() rating = '4,8';
  @Input() availability = 'Prosti termini';
  @Input() visualClass = 'visual-football';
  @Input() icon: IconDefinition = faFutbol;

  readonly faStar = faStar;
  readonly faLocationDot = faLocationDot;
  readonly faArrowRight = faArrowRight;
}
