import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faFutbol, faEnvelope, faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, FaIconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  readonly faFutbol = faFutbol;
  readonly faEnvelope = faEnvelope;
  readonly faPhone = faPhone;
  readonly faLocationDot = faLocationDot;
}
