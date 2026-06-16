import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-settings',
  template: `
    <section class="page">
      <h2>Configuración</h2>
      <p>Aquí van las opciones globales de la aplicación.</p>
    </section>
  `,
  styles: [`.page{padding:1rem}`]
})
export class SettingsComponent {}
