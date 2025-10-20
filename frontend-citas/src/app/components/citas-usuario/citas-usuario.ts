import { Component, OnInit } from '@angular/core';
import { CitaService } from '../../services/cita.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-citas-usuario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './citas-usuario.html',
  styleUrls: ['./citas-usuario.css']
})
export class CitasUsuarioComponent implements OnInit {

  citas: any[] = [];
  usuario: any;

  constructor(private citaService: CitaService) {}

  ngOnInit(): void {
    this.usuario = JSON.parse(localStorage.getItem('usuario')!);

    if (this.usuario) {
      this.citaService.getCitasPorUsuario(this.usuario.id).subscribe(data => {
        this.citas = data;
      });
    }
  }
}
