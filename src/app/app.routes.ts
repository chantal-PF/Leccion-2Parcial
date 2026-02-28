import { Routes } from '@angular/router';
import { Genero } from './genero/genero';
import { CrearGenero } from './genero/crear-genero/crear-genero';
import { EditarGenero } from './genero/editar-genero/editar-genero';

export const routes: Routes = [

    {path: 'genero', component: Genero },
    { path:'crearGenero', component: CrearGenero },
    { path:'editarGenero/:id', component: EditarGenero },

];
