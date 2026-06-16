import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-recetas',
  imports: [CommonModule],
  template: `
    <section class="recetas">
      <h1>Recetas / Productos</h1>
      <p>Estructura de costos (placeholder).</p>
    </section>
  `,
  styles: [ `:host{display:block;padding:1rem} h1{margin:0 0 .5rem 0}` ]
})
export class RecetasComponent {}
