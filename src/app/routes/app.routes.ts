import { Routes } from '@angular/router';
import { LoginComponent } from '../components/login.component';
import { ManageComponent } from '../components/manage.component';
import { MechanicComponent } from '../components/mechanic.component';
import { authGuard } from '../guards/auth.guard';
import { roleGuard } from '../guards/role.guard';

export const routes: Routes = [
  {path: '', pathMatch: 'full', redirectTo: 'login' },
  {path: 'login', component: LoginComponent },
  {
    path: 'manager',
    component: ManageComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'manager' }
  },
  {
    path: 'mechanic',
    component: MechanicComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'mechanic' }
  },
  {path : '**', redirectTo: 'login' }
];



