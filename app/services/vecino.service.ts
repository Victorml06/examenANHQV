import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class VecinoService {

  constructor() { }

  vecinos = [
    {id: 1, nombre: 'Samu', piso: '2ºA', deuda: 100},
    {id: 2, nombre: 'Aitor', piso: '1ºB', deuda: 200}
  ]

  getVecino(){
    return this.vecinos;
  }

  anadirVecino(nuevoNombre:string, nuevoPiso:string, nuevoDeuda:number){
    this.vecinos.push({id: this.vecinos.length+1, nombre:nuevoNombre, piso:nuevoPiso, deuda:nuevoDeuda});

  }

  editarVecino(idComprobar:number){
    let nuevoPiso = String(prompt("nuevo piso"));

    this.vecinos.forEach(element => {
      if(element.id==idComprobar){
        element.piso = nuevoPiso;
      }
    });
  }

  eliminarVecino(idComprobar:number){
    this.vecinos.forEach(element => {
      if(element.id==idComprobar){
        this.vecinos.splice(idComprobar-1, 1);
      }
    });
  }
  
}
