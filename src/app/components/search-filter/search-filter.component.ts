import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faLocationDot, faMagnifyingGlass, faSliders, faCalendarDays } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-search-filter',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, FaIconComponent],
  templateUrl: './search-filter.component.html',
  styleUrl: './search-filter.component.css'
})
export class SearchFilterComponent {
  location = '';
  sport = 'Vsi športi';
  date = '';
  maxPrice = 'Vse cene';
  time = 'Poljuben termin';
  availability = 'Vsa igrišča';

  readonly faLocationDot = faLocationDot;
  readonly faMagnifyingGlass = faMagnifyingGlass;
  readonly faSliders = faSliders;
  readonly faCalendarDays = faCalendarDays;

  constructor(private readonly router: Router) {}

  searchCourts(): void {
    this.router.navigate(['/igrisca'], {
      queryParams: {
        lokacija: this.location || null,
        sport: this.sport === 'Vsi športi' ? null : this.sport,
        datum: this.date || null,
        cena: this.maxPrice === 'Vse cene' ? null : this.maxPrice,
        ura: this.time === 'Poljuben termin' ? null : this.time,
        razpolozljivost: this.availability === 'Vsa igrišča' ? null : this.availability
      }
    });
  }
}
