import { Component, inject, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { GeneroService } from '../genero-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-genero',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatDividerModule, MatIconModule, MatFormFieldModule, MatInputModule, RouterLink],
  templateUrl: './genero.html',
  styleUrls: ['./genero.css'],
})
export class Genero {

private generoservice = inject(GeneroService);

ngOnInit(): void {
    this.obtenerGeneros();
  }

 displayedColumns: string[] = ['id', 'nombre', 'accion'];
  DataSource = new MatTableDataSource();

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.DataSource.filter = filterValue.trim().toLowerCase();
  }

  obtenerGeneros(){
    this.generoservice.obtenerGenero().subscribe(data => {
      console.log(data);
      this.DataSource.data = data;
    });
    
 }
    eliminarGenero(id: number){
    console.log(id);
    this.generoservice.EliminarGenero(id).subscribe(data =>{
      this.obtenerGeneros();
    });
  }
}