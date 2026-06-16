import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-reportes',
  imports: [CommonModule],
  template: `
    <section class="reportes">
      <h1>Reportes y Precios</h1>
      <p>Reportes y fijación de precios (placeholder).</p>
    </section>
  `,
  styles: [ `:host{display:block;padding:1rem} h1{margin:0 0 .5rem 0}` ]
})
export class ReportesComponent {}
