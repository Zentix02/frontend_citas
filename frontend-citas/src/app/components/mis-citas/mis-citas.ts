import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../services/cita.service';
import { Cita } from '../../models/cita';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-mis-citas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mis-citas.html',
  styleUrls: ['./mis-citas.css']
})
export class MisCitasComponent implements OnInit {
  citas: Cita[] = [];
  usuario: any | null = null;
  cargando = false;
  error = '';

  constructor(private citaService: CitaService) { }

  ngOnInit(): void {
    const almacen = localStorage.getItem('usuario');
    if (!almacen) {
      this.error = 'No hay usuario logueado.';
      return;
    }
    try {
      this.usuario = JSON.parse(almacen);
    } catch (e) {
      this.error = 'Usuario inválido en localStorage.';
      return;
    }

    this.cargarCitas();
  }

  cargarCitas() {
    if (!this.usuario?.id) {
      this.error = 'ID de usuario no disponible.';
      return;
    }
    this.cargando = true;
    this.citaService.getCitasPorUsuario(this.usuario.id).subscribe(
      (data: Cita[]) => {
        this.citas = data;
        console.log("🚀 Citas recibidas en Angular:", this.citas); 
      },
      error => {
        console.error("❌ Error al obtener citas:", error);
      }
    );
  }
}
