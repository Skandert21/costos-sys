import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  template: `
    <section class="dashboard">
      <h1>Dashboard</h1>
      <p>Vista general con KPIs y métricas.</p>
    </section>
  `,
  styles: [
    `:host { display:block; padding:1rem } h1{margin:0 0 .5rem 0}`
  ]
})
export class DashboardComponent {}
