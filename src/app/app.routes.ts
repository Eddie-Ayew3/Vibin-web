import { Routes } from '@angular/router';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { WaitlistPageComponent } from './pages/waitlist-page/waitlist-page.component';

export const routes: Routes = [
  { path: '', component: LandingPageComponent, title: 'Vibin — See the vibe. Decide tonight.' },
  { path: 'waitlist', component: WaitlistPageComponent, title: 'Join the Vibin waitlist' },
  { path: '**', redirectTo: '' },
];