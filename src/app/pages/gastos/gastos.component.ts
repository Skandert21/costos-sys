import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-gastos',
  imports: [CommonModule],
  template: `
    <section class="gastos">
      <h1>Gastos Fijos</h1>
      <p>Módulo de prorrateo (placeholder).</p>
    </section>
  `,
  styles: [ `:host{display:block;padding:1rem} h1{margin:0 0 .5rem 0}` ]
})
export class GastosComponent {}
