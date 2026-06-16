import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

type Proveedor = {
  id: string;
  nombre_empresa: string;
  contacto_principal?: string;
  telefono: string;
  email?: string;
  estado: boolean;
};

@Component({
  standalone: true,
  selector: 'app-proveedores',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="page">
      <header class="page-header">
        <h2>Proveedores</h2>
        <button class="btn primary" (click)="openNew()"><i class="fa-solid fa-plus" aria-hidden></i> Nuevo</button>
      </header>

      <div class="table-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Empresa</th>
              <th>Contacto</th>
              <th>Teléfono</th>
              <th>Email</th>
              <th>Estado</th>
              <th style="width:120px">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of providers; trackBy: trackById">
              <td>{{p.nombre_empresa}}</td>
              <td>{{p.contacto_principal || '—'}}</td>
              <td>{{p.telefono}}</td>
              <td>{{p.email || '—'}}</td>
              <td>{{p.estado ? 'Activo' : 'Inactivo'}}</td>
              <td>
                <div class="actions">
                  <button class="icon-btn success" (click)="edit(p)" title="Editar">
                    <i class="fa-solid fa-pencil"></i>
                  </button>
                  <button class="icon-btn danger" (click)="remove(p.id)" title="Eliminar">
                    <i class="fa-solid fa-x"></i>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="providers.length === 0">
              <td colspan="6" class="empty">No hay proveedores registrados.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Drawer / Offcanvas -->
      <aside class="drawer" [class.open]="drawerOpen">
        <div class="drawer-header">
          <h3>{{ editing ? 'Editar Proveedor' : 'Nuevo Proveedor' }}</h3>
          <button class="close" (click)="closeDrawer()"><i class="fa-solid fa-x" aria-hidden></i></button>
        </div>
        <form [formGroup]="form" (ngSubmit)="save()" class="drawer-body">
          <label>
            <div class="label">Empresa *</div>
            <input formControlName="nombre_empresa" />
            <div class="error" *ngIf="form.controls['nombre_empresa'].invalid && form.controls['nombre_empresa'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Contacto principal</div>
            <input formControlName="contacto_principal" />
          </label>

          <label>
            <div class="label">Teléfono *</div>
            <input formControlName="telefono" />
            <div class="error" *ngIf="form.controls['telefono'].invalid && form.controls['telefono'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Email</div>
            <input formControlName="email" />
          </label>

          <label class="switch-row">
            <div class="label">Activo</div>
            <input type="checkbox" formControlName="estado"/>
          </label>

          <div class="drawer-actions">
            <button type="button" class="btn ghost" (click)="closeDrawer()">Cancelar</button>
            <button type="submit" class="btn" [disabled]="form.invalid">Guardar</button>
          </div>
        </form>
      </aside>
    </section>
  `,
  styles: [
    `
    .page{padding:1rem}
    .page-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem}
    .btn{background:transparent;border:0;color:var(--color-dark);padding:0.5rem 0.8rem;border-radius:6px;cursor:pointer;display:inline-flex;align-items:center;gap:0.5rem;transition:filter 160ms ease, background-color 160ms ease}
    .btn.primary{background:#0F52FF;color:#ffffff}
    .btn.primary i{color:#ffffff}
    .btn.ghost{background:transparent;border:1px solid rgba(0,0,0,0.06)}
    .btn.small{padding:0.25rem 0.5rem;font-size:0.9rem}
    .table-wrap{overflow:auto;background:var(--color-bg);border-radius:8px;color:var(--color-dark)}
    .data-grid{width:100%;border-collapse:collapse}
    .data-grid th,.data-grid td{padding:0.75rem 0.9rem;text-align:left;border-bottom:1px solid rgba(0,0,0,0.04);color:var(--color-dark)}
    .data-grid .empty{text-align:center;padding:2rem;color:rgba(0,0,0,0.5)}

    /* Drawer styles */
    .drawer{position:fixed;right:0;top:0;height:100vh;width:420px;max-width:100%;background:var(--color-bg);box-shadow:-12px 0 36px rgba(0,0,0,0.08);transform:translateX(110%);transition:transform 360ms cubic-bezier(.22,.9,.28,1);z-index:120;padding:1rem;display:flex;flex-direction:column}
    .drawer.open{transform:translateX(0)}
    .drawer-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem}
    .drawer-body{display:flex;flex-direction:column;gap:0.75rem;overflow:auto}
    label{display:flex;flex-direction:column}
    input{padding:0.5rem;border:1px solid rgba(0,0,0,0.06);border-radius:6px}
    .label{font-size:0.85rem;color:rgba(0,0,0,0.7);margin-bottom:0.25rem}
    .error{color:#c04444;font-size:0.8rem}
    .switch-row{flex-direction:row;align-items:center;justify-content:space-between}
    .drawer-actions{display:flex;gap:0.5rem;justify-content:flex-end;margin-top:1rem}

    /* Icon action buttons: full color background, white icon */
    .icon-btn{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;border:0;cursor:pointer;transition:filter 140ms ease}
    .actions{display:flex;align-items:center;gap:0.5rem}
    .icon-btn i{font-size:1rem;color:inherit}
    .icon-btn.success{background:#1b7a3a;color:#ffffff}
    .icon-btn.danger{background:#b21919;color:#ffffff}
    .icon-btn.success:hover{filter:brightness(0.72)}
    .icon-btn.danger:hover{filter:brightness(0.72)}

    /* Primary button: full color background, white text/icon */
    .btn.primary:hover{filter:brightness(0.72)}
    .btn.ghost:hover{filter:brightness(0.85)}
    .btn.icon-only{width:40px;height:40px;padding:0;justify-content:center;border-radius:8px}
    .btn.icon-only i{margin:0}

    @media (max-width:768px){
      .drawer{width:100%;}
      /* Mobile spacing for buttons */
      .page-header{gap:0.5rem;padding:0.4rem}
      .page-header .btn{margin-left:0.5rem}
      .icon-btn{margin-left:0.5rem}
      .drawer-actions .btn{min-width:96px}
    }
  `
  ]
})
export class ProveedoresComponent implements OnInit {
  providers: Proveedor[] = [];

  drawerOpen = false;
  editing = false;

  form = new FormBuilder().group({
    id: [''],
    nombre_empresa: ['', [Validators.required]],
    contacto_principal: [''],
    telefono: ['', [Validators.required]],
    email: [''],
    estado: [true]
  });

  trackById(index: number, item: Proveedor){ return item.id }

  uuid(){
    // simple v4 UUID
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0; const v = c === 'x' ? r : (r & 0x3 | 0x8); return v.toString(16);
    });
  }

  ngOnInit(): void {
    this.loadProviders();
  }

  private loadProviders(){
    // localStorage is not available during SSR; guard against it
    if (typeof window === 'undefined' || !window.localStorage) {
      // during SSR, leave providers empty (client will hydrate and load)
      this.providers = [];
      return;
    }

    try {
      const raw = window.localStorage.getItem('providers');
      if (raw) {
        this.providers = JSON.parse(raw) as Proveedor[];
      } else {
        // seed with sample data the first time
        this.providers = [
          { id: this.uuid(), nombre_empresa: 'Alimentos SA', contacto_principal: 'María Pérez', telefono: '555-1234', email: 'maria@alimentos.example', estado: true },
          { id: this.uuid(), nombre_empresa: 'Envases MX', contacto_principal: 'Juan López', telefono: '555-9876', email: '', estado: true }
        ];
        this.saveProviders();
      }
    } catch (e) {
      console.error('Error loading providers from localStorage', e);
      this.providers = [];
    }
  }

  private saveProviders(){
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem('providers', JSON.stringify(this.providers));
    } catch (e){
      console.error('Error saving providers to localStorage', e);
    }
  }

  openNew(){
    this.editing = false;
    this.form.reset({ id: this.uuid(), nombre_empresa: '', contacto_principal: '', telefono: '', email: '', estado: true });
    this.drawerOpen = true;
  }

  edit(p: Proveedor){
    this.editing = true;
    this.form.patchValue(p);
    this.drawerOpen = true;
  }

  closeDrawer(){
    this.drawerOpen = false;
  }

  save(){
    if (this.form.invalid) { this.form.markAllAsTouched(); return }
    const val = this.form.value as Proveedor;
    const idx = this.providers.findIndex(x => x.id === val.id);
    if (idx >= 0){
      this.providers[idx] = { ...val };
    } else {
      this.providers = [ ...this.providers, { ...val } ];
    }
    this.closeDrawer();
    this.saveProviders();
  }

  remove(id: string){
    this.providers = this.providers.filter(p => p.id !== id);
    this.saveProviders();
  }
}
