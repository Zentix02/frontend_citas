import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  correo: string = '';
  contrasena: string = '';
  mensaje: string = '';
  error: string = '';   

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  iniciarSesion() {
      this.usuarioService.login(this.correo, this.contrasena).subscribe({
    next: (usuario) => {
      localStorage.setItem('usuario', JSON.stringify(usuario)); 
      this.router.navigate(['/mis-citas']);
    },
      error: () => {
        this.error = '❌ Correo o contraseña incorrectos.';
      }
    });
  }
}
