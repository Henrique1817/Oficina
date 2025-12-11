
// O arquivo de rotas define as rotas do aplicativo Angular e aplica os guards apropriados
import { Routes } from '@angular/router';
import { LoginComponent } from '../components/login.component';
import { ManagerComponent } from '../components/manager/manager';
import { MechanicComponent } from '../components/mechanic.component';
import { authGuard } from '../guards/auth.guard';
import { roleGuard } from '../guards/role.guard';

export const routes: Routes = [
  {path: '', pathMatch: 'full', redirectTo: 'login' },
  {path: 'login', component: LoginComponent },
  {
    path: 'manager',
    component: ManagerComponent,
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



