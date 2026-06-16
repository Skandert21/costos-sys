import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { InsumosComponent } from './pages/insumos/insumos.component';
import { RecetasComponent } from './pages/recetas/recetas.component';
import { CostosFijosComponent } from './pages/costos-fijos/costos-fijos.component';
import { ReportesComponent } from './pages/reportes/reportes.component';
import { ProveedoresComponent } from './pages/proveedores/proveedores.component';
import { HistorialPreciosComponent } from './pages/historial-precios/historial-precios.component';
import { SimuladorComponent } from './pages/simulador/simulador.component';
import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'insumos', component: InsumosComponent },
  { path: 'proveedores', component: ProveedoresComponent },
  { path: 'recetas', component: RecetasComponent },
  { path: 'costos-fijos', component: CostosFijosComponent },
  { path: 'historial-precios', component: HistorialPreciosComponent },
  { path: 'simulador', component: SimuladorComponent },
  { path: 'reportes', component: ReportesComponent },
  { path: 'settings', component: SettingsComponent },
  { path: '**', redirectTo: '/dashboard' }
];

 
export const appRoutes = routes;

