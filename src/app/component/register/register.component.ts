import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    CardModule,
    DividerModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  register() {
    if (this.password !== this.confirmPassword) {
      console.warn('Las contraseñas no coinciden');
      return;
    }
    console.log('Registrando usuario:', this.username, this.email);
    // Aquí va la lógica de registro
  }

  goToLogin() {
    console.log('Redirigir a iniciar sesión');
    // Ejemplo: this.router.navigate(['/login']);
  }
}
