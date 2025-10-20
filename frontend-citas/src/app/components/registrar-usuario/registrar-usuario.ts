import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-registrar-usuario',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './registrar-usuario.html',
  styleUrls: ['./registrar-usuario.css']
})
export class RegistrarUsuarioComponent {
  usuario: Usuario = {
    nombre: '',
    apellido: '',
    correo: '',
    contrasena: '',
    rol: 'PACIENTE'
  };

  constructor(private usuarioService: UsuarioService) {}

  registrar(): void {
    this.usuarioService.crearUsuario(this.usuario).subscribe({
      next: () => alert('Usuario registrado correctamente'),
      error: (err) => alert('Error al registrar: ' + err.message)
    });
  }
}
