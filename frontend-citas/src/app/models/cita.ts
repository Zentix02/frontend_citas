// src/app/models/cita.ts
export interface UsuarioMin {
  id: number;
  nombre: string;
  apellido: string;
  correo?: string;
  rol?: string;
  fechaRegistro?: string;
}

export interface Especialidad {
  id: number;
  nombre: string;
  descripcion?: string;
}

export interface Medico {
  id: number;
  usuario: UsuarioMin;
  especialidad?: Especialidad;
}

export interface Paciente {
  id: number;
  nombre: string;
  apellido: string;
  correo?: string;
  rol?: string;
  fechaRegistro?: string;
}

export interface Cita {
  id: number;
  motivo: string;
  estado: string;
  fecha: string;
  fechaCreacion: string;
  medico: {
    usuario: {
      nombre: string;
      apellido: string;
    };
    especialidad: {
      nombre: string;
    };
  };
}