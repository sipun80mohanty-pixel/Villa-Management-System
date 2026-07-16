import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Villas } from './pages/villas/villas';
import { VillaDetails } from './pages/villa-details/villa-details';
import { VillaForm } from './pages/villa-form/villa-form';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'villas',
    component: Villas
  },

  {
    path: 'villa-form',
    component: VillaForm
  },

  {
    path: 'villa-form/:id',
    component: VillaForm
  },

  {
    path: 'villa-details/:id',
    component: VillaDetails
  },
  
  {
    path: 'contact',
    component: Contact
  }

];