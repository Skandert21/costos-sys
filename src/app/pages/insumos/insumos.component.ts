import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

type Proveedor = { id: string; nombre_empresa: string };
type Insumo = {
  id: string;
  id_proveedor: string;
  nombre: string;
  unidad_medida: string;
  costo_unitario: number;
  merma_porcentaje: number;
  estado: boolean;
};

@Component({
  standalone: true,
  selector: 'app-insumos',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="page">
      <header class="page-header">
        <h2>Insumos (Materia Prima)</h2>
        <button class="btn primary" (click)="openNew()"><i class="fa-solid fa-plus" aria-hidden></i> Nuevo</button>
      </header>

      <div class="table-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Proveedor</th>
              <th>Unidad</th>
              <th>Costo unitario</th>
              <th>Merma %</th>
              <th>Estado</th>
              <th style="width:120px">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let i of insumos; trackBy: trackById">
              <td>{{i.nombre}}</td>
              <td>{{providerName(i.id_proveedor) || '—'}}</td>
              <td>{{i.unidad_medida}}</td>
              <td>{{i.costo_unitario | number:'1.2-4'}}</td>
              <td>{{i.merma_porcentaje | number:'1.2-2'}}</td>
              <td>{{i.estado ? 'Activo' : 'Inactivo'}}</td>
              <td>
                <div class="actions">
                  <button class="icon-btn success" (click)="edit(i)" title="Editar"><i class="fa-solid fa-pencil"></i></button>
                  <button class="icon-btn danger" (click)="remove(i.id)" title="Eliminar"><i class="fa-solid fa-x"></i></button>
                </div>
              </td>
            </tr>
            <tr *ngIf="insumos.length === 0">
              <td colspan="7" class="empty">No hay insumos registrados.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Drawer -->
      <aside class="drawer" [class.open]="drawerOpen">
        <div class="drawer-header">
          <h3>{{ editing ? 'Editar Insumo' : 'Nuevo Insumo' }}</h3>
          <button class="close" (click)="closeDrawer()"><i class="fa-solid fa-x" aria-hidden></i></button>
        </div>

        <form [formGroup]="form" (ngSubmit)="save()" class="drawer-body">
          <label>
            <div class="label">Proveedor *</div>
            <select formControlName="id_proveedor">
              <option value="">-- Seleccionar --</option>
              <option *ngFor="let p of providers" [value]="p.id">{{p.nombre_empresa}}</option>
            </select>
            <div class="error" *ngIf="form.controls['id_proveedor'].invalid && form.controls['id_proveedor'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Nombre *</div>
            <input formControlName="nombre" />
            <div class="error" *ngIf="form.controls['nombre'].invalid && form.controls['nombre'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Unidad de medida *</div>
            <select formControlName="unidad_medida">
              <option value="">-- Seleccionar --</option>
              <option value="kg">kg</option>
              <option value="litro">litro</option>
              <option value="unidad">unidad</option>
              <option value="metro">metro</option>
              <option value="paquete">paquete</option>
            </select>
            <div class="error" *ngIf="form.controls['unidad_medida'].invalid && form.controls['unidad_medida'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Costo unitario *</div>
            <input type="number" step="0.01" formControlName="costo_unitario" />
            <div class="error" *ngIf="form.controls['costo_unitario'].invalid && form.controls['costo_unitario'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Merma % *</div>
            <input type="number" step="0.01" min="0" max="100" formControlName="merma_porcentaje" />
            <div class="error" *ngIf="form.controls['merma_porcentaje'].invalid && form.controls['merma_porcentaje'].touched">Valor entre 0 y 100</div>
          </label>

          <label class="switch-row">
            <div class="label">Activo</div>
            <input type="checkbox" formControlName="estado" />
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
    select,input{padding:0.5rem;border:1px solid rgba(0,0,0,0.06);border-radius:6px}
    .label{font-size:0.85rem;color:rgba(0,0,0,0.7);margin-bottom:0.25rem}
    .error{color:#c04444;font-size:0.8rem}
    .switch-row{flex-direction:row;align-items:center;justify-content:space-between}
    .drawer-actions{display:flex;gap:0.5rem;justify-content:flex-end;margin-top:1rem}

    .icon-btn{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;border:0;cursor:pointer;transition:filter 140ms ease}
    .icon-btn i{font-size:1rem;color:inherit}
    .icon-btn.success{background:#1b7a3a;color:#ffffff}
    .icon-btn.danger{background:#b21919;color:#ffffff}
    .icon-btn.success:hover{filter:brightness(0.72)}
    .icon-btn.danger:hover{filter:brightness(0.72)}

    .actions{display:flex;align-items:center;gap:0.5rem}

    .btn.primary:hover{filter:brightness(0.72)}
    .btn.ghost:hover{filter:brightness(0.85)}

    @media (max-width:768px){
      .drawer{width:100%;}
      .page-header{gap:0.5rem;padding:0.4rem}
      .page-header .btn{margin-left:0.5rem}
      .icon-btn{margin-left:0.5rem}
      .drawer-actions .btn{min-width:96px}
    }
  `
  ]
})
export class InsumosComponent implements OnInit {
  providers: Proveedor[] = [];
  insumos: Insumo[] = [];

  drawerOpen = false;
  editing = false;

  form = new FormBuilder().group({
    id: [''],
    id_proveedor: ['', [Validators.required]],
    nombre: ['', [Validators.required]],
    unidad_medida: ['', [Validators.required]],
    costo_unitario: [0, [Validators.required]],
    merma_porcentaje: [0, [Validators.required]],
    estado: [true]
  });

  ngOnInit(): void {
    this.loadProviders();
    this.loadInsumos();
  }

  private loadProviders(){
    if (typeof window === 'undefined' || !window.localStorage) { this.providers = []; return; }
    try{ const raw = window.localStorage.getItem('providers'); if (raw) this.providers = JSON.parse(raw) as Proveedor[]; }catch(e){ console.error(e); this.providers = [] }
  }

  private loadInsumos(){
    if (typeof window === 'undefined' || !window.localStorage) { this.insumos = []; return; }
    try{ const raw = window.localStorage.getItem('insumos'); if (raw) this.insumos = JSON.parse(raw) as Insumo[]; else this.insumos = []; }catch(e){ console.error(e); this.insumos = [] }
  }

  private saveInsumos(){ if (typeof window === 'undefined' || !window.localStorage) return; try{ window.localStorage.setItem('insumos', JSON.stringify(this.insumos)); }catch(e){console.error(e)} }

  trackById(index:number,item:Insumo){ return item.id }

  providerName(id:string){ return this.providers.find(p=>p.id===id)?.nombre_empresa }

  uuid(){ return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;const v=c==='x'?r:(r&0x3|0x8);return v.toString(16) }) }

  openNew(){ this.editing=false; this.form.reset({ id: this.uuid(), id_proveedor:'', nombre:'', unidad_medida:'', costo_unitario:0, merma_porcentaje:0, estado:true }); this.drawerOpen=true }

  edit(i:Insumo){ this.editing=true; this.form.patchValue(i); this.drawerOpen=true }

  closeDrawer(){ this.drawerOpen=false }

  save(){ if (this.form.invalid){ this.form.markAllAsTouched(); return } const val = this.form.value as Insumo; const idx=this.insumos.findIndex(x=>x.id===val.id); if(idx>=0){ this.insumos[idx]={...val} }else{ this.insumos=[...this.insumos,{...val}] } this.closeDrawer(); this.saveInsumos(); }

  remove(id:string){ this.insumos=this.insumos.filter(i=>i.id!==id); this.saveInsumos() }
}
