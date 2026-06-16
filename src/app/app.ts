import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { seedLocalStorage } from './utils/seed-localstorage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, SidebarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestion-costos');
  protected readonly sidebarOpen = signal(true);

  constructor(){
    // start closed on small screens for better mobile UX
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      this.sidebarOpen.set(false);
    }

    // seed sample data for development / testing (no overwrite)
    if (typeof window !== 'undefined') {
      seedLocalStorage();
    }
  }

  protected toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }

  protected onSidebarClose(){
    // only auto-close when on small screens (overlay UX)
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      this.sidebarOpen.set(false);
    }
  }
}
