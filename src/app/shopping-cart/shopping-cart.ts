import {Component, signal, computed} from '@angular/core';
import {CommonModule} from '@angular/common';
import { CartItem } from '../models/CartItem';

@Component
({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.css'
})

export class ShoppingCartComponent 
{
  cartItems = signal<CartItem[]>
  ([
    { id: 1, name: 'Mechanical Keyboard', price: 150, quantity: 1 },
    { id: 2, name: 'Wireless Mouse', price: 80, quantity: 2 }
  ]);

  readonly taxRate = 0.08; // constant

  totalItemCount = computed(() => 
  {
    return this.cartItems().reduce((acc, item) => acc + item.quantity, 0);
  });

  subtotal = computed(() => 
  {
    return this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0);
  });

  taxAmount = computed(() => 
  {
    return this.subtotal() * this.taxRate;
  });

  grandTotal = computed(() => 
  {
    return this.subtotal() + this.taxAmount();
  });

  updateQuantity(id: number, delta: number) 
  {
    this.cartItems.update(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(0, item.quantity + delta) } 
          : item
      )
    );
  }
}