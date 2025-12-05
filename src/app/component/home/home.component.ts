import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, CarouselModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  heroItems = [
    { image: '/descuentos.jpg', title: '¡Aprovecha estas increíbles ofertas!' },
    { image: '/descuentos.jpg', title: 'Promoción especial de temporada' }
  ];

  products = [
    { name: 'Audífonos Sony', price: 1499.0, image: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' },
    { name: 'Audífonos Bose', price: 2999.0, image: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' }
  ];

  goToPromotions() {
    console.log('Ir a promociones');
  }

  addToCart(productName: string) {
    console.log(`Agregado al carrito: ${productName}`);
  }
}
