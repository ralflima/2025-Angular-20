import { Component } from '@angular/core';

@Component({
  selector: 'app-primeiro-componente',
  imports: [],
  templateUrl: './primeiro-componente.html',
  styleUrl: './primeiro-componente.css'
})
export class PrimeiroComponente {
  nome:string = 'Ralf';
  media:number = 8;
  pessoa = {
    nome:'Ralf',
    idade:35
  }
  
  mensagem():string{
    return 'Hello World!';
  }
}
