import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CourtsComponent } from './pages/courts/courts.component';
import { ReservationComponent } from './pages/reservation/reservation.component';
import { MyReservationsComponent } from './pages/my-reservations/my-reservations.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ReviewsComponent } from './pages/reviews/reviews.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Domov | PlayZone' },
  { path: 'igrisca', component: CourtsComponent, title: 'Športna igrišča | PlayZone' },
  { path: 'rezervacija', component: ReservationComponent, title: 'Rezervacija | PlayZone' },
  { path: 'moje-rezervacije', component: MyReservationsComponent, title: 'Moje rezervacije | PlayZone' },
  { path: 'prijava', component: LoginComponent, title: 'Prijava | PlayZone' },
  { path: 'registracija', component: RegisterComponent, title: 'Registracija | PlayZone' },
  { path: 'ocene', component: ReviewsComponent, title: 'Ocene igrišč | PlayZone' },
  { path: 'upravljanje', component: AdminComponent, title: 'Upravljanje | PlayZone' },
  { path: 'o-aplikaciji', component: AboutComponent, title: 'O aplikaciji | PlayZone' },
  { path: 'kontakt', component: ContactComponent, title: 'Kontakt | PlayZone' },
  { path: '**', redirectTo: '' }
];
