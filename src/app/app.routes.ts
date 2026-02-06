import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CdkDragDropConnectedSortingExample } from './pages/example/example';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'example',
    component: CdkDragDropConnectedSortingExample,
  },
];
