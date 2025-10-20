import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegistrarUsuarioComponent } from './components/registrar-usuario/registrar-usuario';
import { ListaUsuariosComponent } from './components/lista-usuarios/lista-usuarios';
import { CitasUsuarioComponent } from './components/citas-usuario/citas-usuario';
import { MisCitasComponent } from './components/mis-citas/mis-citas';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'registrar', component: RegistrarUsuarioComponent },
  { path: 'usuarios', component: ListaUsuariosComponent },
  { path: 'mis-citas', component: CitasUsuarioComponent },
  { path: 'mis-citas', component: MisCitasComponent }
];
