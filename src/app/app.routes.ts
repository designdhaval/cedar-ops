import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { PickFlight } from './report-delay/pick-flight';
import { Details } from './report-delay/details';
import { Review } from './report-delay/review';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'report-delay', component: PickFlight },
  { path: 'report-delay/details', component: Details },
  { path: 'report-delay/review', component: Review },
];
