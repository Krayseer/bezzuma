import {Component} from '@angular/core';
import {Layout} from './layout/layout';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [
    Layout
  ],
  styleUrl: './app.scss'
})
export class App {
}
