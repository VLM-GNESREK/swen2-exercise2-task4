import { Component, signal } from '@angular/core';
import { ShoppingCartComponent } from "./shopping-cart/shopping-cart";

@Component({
  selector: 'app-root',
  imports: [ShoppingCartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('T4-signalv2-demo');
}
