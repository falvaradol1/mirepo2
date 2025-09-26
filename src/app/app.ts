import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  nombre = 'Fernando Alvarado Lopez';
  carne = '5190-18-17420';
  inputNumeros = '';
  primos: number[] = [];
  noPrimos: number[] = [];
  sumaPrimos = 0;

  esPrimo(num: number): boolean {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  }

  procesarNumeros(): void {
    const lista = this.inputNumeros
      .split(',')
      .map(n => parseInt(n.trim()))
      .filter(n => !isNaN(n));

    this.primos = lista.filter(n => this.esPrimo(n));
    this.noPrimos = lista.filter(n => !this.esPrimo(n));
    this.sumaPrimos = this.primos.reduce((acc, curr) => acc + curr, 0);
  }
}
