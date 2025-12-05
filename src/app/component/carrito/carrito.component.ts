import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, InputNumberModule],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent {
  carrito = [
    {
      nombre: 'Audífonos Sony',
      modelo: 'Sony v3 pro',
      precioNormal: 1499,
      precioOferta: 999,
      cantidad: 1,
      imagen: '/Audifonos-Sony-WH-CH510-NEGR_1.jpg'
    }
    // Puedes agregar más productos aquí
  ];

  aumentarCantidad(item: any) {
    if (item.cantidad < 10) item.cantidad++;
  }

  disminuirCantidad(item: any) {
    if (item.cantidad > 1) item.cantidad--;
  }

  eliminarProducto(item: any) {
    this.carrito = this.carrito.filter(p => p !== item);
  }

  calcularSubtotal(): number {
    return this.carrito.reduce((sum, item) => sum + item.precioOferta * item.cantidad, 0);
  }

  calcularCostosImportacion(): number {
    return this.carrito.length * 165; // ejemplo fijo
  }

  calcularTotal(): number {
    return this.calcularSubtotal() + this.calcularCostosImportacion();
  }

  continuarCompra() {
    console.log('Continuar con la compra');
  }
}
