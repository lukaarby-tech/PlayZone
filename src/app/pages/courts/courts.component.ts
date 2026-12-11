import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { faFutbol, faBasketball, faTableTennisPaddleBall, faVolleyball } from '@fortawesome/free-solid-svg-icons';
import { SearchFilterComponent } from '../../components/search-filter/search-filter.component';
import { CourtCardComponent } from '../../components/court-card/court-card.component';

@Component({
  selector: 'app-courts',
  standalone: true,
  imports: [SearchFilterComponent, CourtCardComponent],
  templateUrl: './courts.component.html',
  styleUrl: './courts.component.css'
})
export class CourtsComponent {
  readonly faFutbol = faFutbol;
  readonly faBasketball = faBasketball;
  readonly faTableTennisPaddleBall = faTableTennisPaddleBall;
  readonly faVolleyball = faVolleyball;

  selectedLocation = '';
  selectedSport = '';

  showPtuj = true;
  showMaribor = true;
  showCelje = true;
  showMurska = true;
  noResults = false;

  constructor(private readonly route: ActivatedRoute) {
    this.route.queryParamMap.subscribe((params) => {
      this.selectedLocation = (params.get('lokacija') || '').trim().toLocaleLowerCase('sl');
      this.selectedSport = (params.get('sport') || '').trim().toLocaleLowerCase('sl');

      const locationMatches = (city: string): boolean =>
        !this.selectedLocation || city.toLocaleLowerCase('sl').includes(this.selectedLocation);

      const sportMatches = (sport: string): boolean =>
        !this.selectedSport || sport.toLocaleLowerCase('sl') === this.selectedSport;

      const priceValue = Number.parseInt(
        (params.get('cena') || '').replace(/[^0-9]/g, ''),
        10
      );

      const priceMatches = (price: number): boolean =>
        Number.isNaN(priceValue) || price <= priceValue;

      this.showPtuj = locationMatches('Ptuj') && sportMatches('Nogomet') && priceMatches(28);
      this.showMaribor = locationMatches('Maribor') && sportMatches('Košarka') && priceMatches(18);
      this.showCelje = locationMatches('Celje') && sportMatches('Tenis') && priceMatches(16);
      this.showMurska = locationMatches('Murska Sobota') && sportMatches('Odbojka') && priceMatches(22);

      this.noResults = !this.showPtuj && !this.showMaribor && !this.showCelje && !this.showMurska;
    });
  }
}