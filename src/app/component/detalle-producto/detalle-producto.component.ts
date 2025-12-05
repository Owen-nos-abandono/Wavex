import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, InputNumberModule],
  templateUrl: './detalle-producto.component.html',
  styleUrls: ['./detalle-producto.component.css']
})
export class DetalleProductoComponent {
  cantidad = 1;

  incrementarCantidad() {
    this.cantidad++;
  }

  decrementarCantidad() {
    if (this.cantidad > 1) this.cantidad--;
  }

  agregarAlCarrito() {
    console.log('Producto agregado al carrito');
  }
}
