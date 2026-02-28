import { Component, inject } from '@angular/core';
import { GeneroService } from '../../genero-service';
import { Router, RouterLink } from '@angular/router';
import { IGenero } from '../../Interface/GeneroInterfaz';
import { MatAnchor } from '@angular/material/button';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { FormularioGenero } from '../formulario-genero/formulario-genero';

@Component({
  selector: 'app-crear-genero',
  imports: [MatAnchor, RouterLink, MatFormField, MatLabel, MatFormFieldModule, MatInputModule, ReactiveFormsModule, FormularioGenero],
  templateUrl: './crear-genero.html',
  styleUrl: './crear-genero.css',
})
export class CrearGenero {

  service = inject(GeneroService);
  route = inject(Router);

  guardar(genero: IGenero) {
    console.log("Hiciste submit");
    //console.log(this.form.value);
    console.log(` he recibido el posteo del formulario genero: ${JSON.stringify(genero)}`);
    /*let genero: IGenero = {
      nombre:  ''
    }*/
    this.service.GuardarGenero(genero).subscribe(data => {
      console.log(data);
      this.route.navigateByUrl('/genero');
    });
  }


}
