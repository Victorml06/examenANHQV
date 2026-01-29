import { Component } from '@angular/core';
import { VecinoService } from 'src/app/services/vecino.service';

@Component({
  selector: 'app-vecino-list',
  templateUrl: './vecino-list.component.html',
  styleUrls: ['./vecino-list.component.css']
})
export class VecinoListComponent {


  vecinos:any[] = [];
  nuevoNombre:string = '';
  nuevoPiso:string = '';
  nuevoDeuda:number = 0;

  constructor(private serVecinos:VecinoService){}

  ngOnInit(){
    this.vecinos=this.serVecinos.getVecino();
  }

  anadirVecino(){
    this.serVecinos.anadirVecino(this.nuevoNombre, this.nuevoPiso, this.nuevoDeuda);
  }

  editarVecino(idComprobar:number){
    this.serVecinos.editarVecino(idComprobar);
    

  }

  eliminarVecino(idComprobar:number){
    this.serVecinos.eliminarVecino(idComprobar);
  }


}
