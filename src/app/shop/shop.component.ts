import { Component,} from '@angular/core';
import { ItemsService } from '../items.service';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css'],
})
export class ShopComponent {
  quantity: number = 1; // Initial quantity

  increment() {
    this.quantity++;
  }

  decrement() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
  addToCart() {
    // Replace this with your actual logic to add the selected quantity to the cart
    console.log(`Added ${this.quantity} items to the cart.`);
    alert('Item Added to the Cart Successfully');
  }
}