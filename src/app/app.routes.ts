import { Routes } from '@angular/router';
import { VehiculeList} from './vehicules/vehicule-list/vehicule-list';
import { VehiculeForm } from './vehicules/vehicule-form/vehicule-form';
import { TrajetList } from './trajets/trajet-list/trajet-list';
import { TrajetForm } from './trajets/trajet-form/trajet-form';
import { Login } from './auth/login/login';
import { MapView} from './maps/map-view/map-view';
import { Dashboard } from './dashboard/dashboard';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },

  { path: 'vehicules', component: VehiculeList, canActivate: [authGuard] },
  { path: 'vehicules/new', component: VehiculeForm, canActivate: [authGuard] },
  { path: 'vehicules/:id/edit', component: VehiculeForm, canActivate: [authGuard] },

  { path: 'trajets', component: TrajetList, canActivate: [authGuard] },
  { path: 'trajets/new', component: TrajetForm, canActivate: [authGuard] },
  { path: 'trajets/:id/edit', component: TrajetForm, canActivate: [authGuard] },

  { path: 'maps', component: MapView, canActivate: [authGuard] },

  { path: '**', redirectTo: 'login' }
];
