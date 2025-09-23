import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SecretariasComponent } from './pages/secretarias/secretarias.component';
import { ServidoresComponent } from './pages/servidores/servidores.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'secretarias', component: SecretariasComponent },
  { path: 'servidores', component: ServidoresComponent },
  { path: '**', redirectTo: '/home' }
];
