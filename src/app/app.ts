import { Component, signal } from '@angular/core';
import { CartComponent } from './components/cart/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CartComponent],
  template: `<app-cart></app-cart>`
})
export class App {

}
