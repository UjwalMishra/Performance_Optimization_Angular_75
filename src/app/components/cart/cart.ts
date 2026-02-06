import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItemComponent } from '../cart-item/cart-item';

interface Item {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CartItemComponent],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CartComponent {

  readonly items = signal<Item[]>(
    Array.from({ length: 10000 }).map((_, i) => ({
      id: i,
      name: `Premium Product #${i + 1}`,
      price: Math.floor(Math.random() * 100) + 10
    }))
  );

  readonly totalItems = computed(() => this.items().length);
  readonly totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.price, 0)
  );

  trackById(index: number, item: Item) {
    return item.id;
  }

  updateRandomItem() {
    const randomId = Math.floor(Math.random() * 10000);

    this.items.update(prev => prev.map(item =>
      item.id === randomId
        ? { ...item, price: item.price + 10 }
        : item
    ));

    console.log(`Updated item #${randomId + 1}`);
  }
}
