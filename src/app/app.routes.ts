import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { LoginComponent } from './component/login/login.component';
import { RegisterComponent } from './component/register/register.component';
import { DetalleProductoComponent } from './component/detalle-producto/detalle-producto.component';
import { CarritoComponent } from './component/carrito/carrito.component';
import { CatalogoComponent } from './component/catalogo/catalogo.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'detalle-producto', component: DetalleProductoComponent},
  { path:  'catalogo', component: CatalogoComponent},
  { path: 'carrito', component: CarritoComponent}
];
