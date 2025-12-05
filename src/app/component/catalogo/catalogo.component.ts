import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, RippleModule],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css']
})
export class CatalogoComponent {
  productos = [
    { nombre: 'Audífonos Sony WH-CH510', precioNormal: 1499, precioOferta: 999, imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' },
    { nombre: 'Audífonos Sony WH-CH520', precioNormal: 1499, precioOferta: 999, imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' },
    { nombre: 'Audífonos Sony ZX310', precioNormal: 1499, precioOferta: 999, imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' },
    { nombre: 'Audífonos Sony ExtraBass', precioNormal: 1499, precioOferta: 999, imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' },
    { nombre: 'Audífonos Sony Over-Ear', precioNormal: 1499, precioOferta: 999, imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' },
    { nombre: 'Audífonos Sony ZX110', precioNormal: 1499, precioOferta: 999, imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' },
    { nombre: 'Audífonos Sony WH-XB700', precioNormal: 1499, precioOferta: 999, imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' },
    { nombre: 'Audífonos Sony Noise Cancelling', precioNormal: 1499, precioOferta: 999, imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg' }
  ];

  agregarCarrito(producto: string) {
    console.log(`Agregado al carrito: ${producto}`);
  }
}
