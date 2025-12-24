import {Routes} from '@angular/router';
import {Rooms} from './pages/rooms/rooms';
import {Home} from './pages/home/home';

export const routes: Routes = [
  {path: '', component: Home},
  {path: 'rooms', component: Rooms}
];
