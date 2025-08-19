import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DataBindingsComponent } from './components/data-bindings/data-bindings.component';
import { DataBindingsLatestComponent } from './components/data-bindings-latest/data-bindings-latest.component';
import { AboutComponent } from './pages/about/about.component';
import { CoursesComponent } from './components/courses/courses.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, //default route
  { 
    path: 'home', 
    component: HomeComponent 
  },
  {
    path: 'data-bindings-latest',
    loadComponent: () =>
      import('./components/data-bindings-latest/data-bindings-latest.component')
        .then((m) => m.DataBindingsLatestComponent)
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'contact-us',
    loadComponent: () =>
      import('./pages/contact-us-reactive/contact-us-reactive.component').then(
        (m) => m.ContactUsReactiveComponent)
  },
  {

    path: 'courses',
      component: CoursesComponent,

  },

  { path: '**', redirectTo: 'home' }, //no route matches then return to home component
];
