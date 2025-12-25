import {Routes} from '@angular/router';
import {Rooms} from './pages/rooms/rooms';
import {Home} from './pages/home/home';
import {Chat} from './pages/chat/chat';
import {Profile} from './pages/profile/profile';

export const routes: Routes = [
  {path: '', component: Home},
  {path: 'rooms', component: Rooms},
  {path: 'chat', component: Chat},
  {path: 'profile', component: Profile}
];
