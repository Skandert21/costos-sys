import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

type Coste = {
  id: string;
  descripcion: string;
  tipo: 'Fijo' | 'Variable Indirecto';
  frecuencia: 'Mensual' | 'Por Unidad';
  monto: number;
  estado: boolean;
};

@Component({
  standalone: true,
  selector: 'app-costos-fijos',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="page">
      <header class="page-header">
        <h2>Costos Fijos (Gastos Operativos)</h2>
        <button class="btn primary" (click)="openNew()"><i class="fa-solid fa-plus"></i> Nuevo</button>
      </header>

      <div class="table-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Descripción</th>
              <th>Tipo</th>
              <th>Frecuencia</th>
              <th>Monto</th>
              <th>Estado</th>
              <th style="width:120px">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let c of costos; trackBy: trackById">
              <td>{{c.descripcion}}</td>
              <td>{{c.tipo}}</td>
              <td>{{c.frecuencia}}</td>
              <td>{{c.monto | number:'1.2-4'}}</td>
              <td>{{c.estado ? 'Activo' : 'Inactivo'}}</td>
              <td>
                <div class="actions">
                  <button class="icon-btn success" (click)="edit(c)" title="Editar"><i class="fa-solid fa-pencil"></i></button>
                  <button class="icon-btn danger" (click)="remove(c.id)" title="Eliminar"><i class="fa-solid fa-x"></i></button>
                </div>
              </td>
            </tr>
            <tr *ngIf="costos.length === 0">
              <td colspan="6" class="empty">No hay registros.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <aside class="drawer" [class.open]="drawerOpen">
        <div class="drawer-header">
          <h3>{{ editing ? 'Editar' : 'Nuevo' }} Costo Fijo</h3>
          <button class="close" (click)="closeDrawer()"><i class="fa-solid fa-x"></i></button>
        </div>

        <form [formGroup]="form" (ngSubmit)="saveForm()" class="drawer-body">
          <label>
            <div class="label">Descripción *</div>
            <input formControlName="descripcion" />
            <div class="error" *ngIf="form.controls['descripcion'].invalid && form.controls['descripcion'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Tipo *</div>
            <select formControlName="tipo">
              <option value="">-- Seleccionar --</option>
              <option value="Fijo">Fijo</option>
              <option value="Variable Indirecto">Variable Indirecto</option>
            </select>
            <div class="error" *ngIf="form.controls['tipo'].invalid && form.controls['tipo'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Frecuencia *</div>
            <select formControlName="frecuencia">
              <option value="">-- Seleccionar --</option>
              <option value="Mensual">Mensual</option>
              <option value="Por Unidad">Por Unidad</option>
            </select>
            <div class="error" *ngIf="form.controls['frecuencia'].invalid && form.controls['frecuencia'].touched">Requerido</div>
          </label>

          <label>
            <div class="label">Monto *</div>
            <input type="number" step="0.01" min="0" formControlName="monto" />
            <div class="error" *ngIf="form.controls['monto'].invalid && form.controls['monto'].touched">Requerido (>= 0)</div>
          </label>

          <label class="switch-row">
            <div class="label">Estado</div>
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
    .btn{background:transparent;border:0;color:var(--color-dark);padding:0.5rem 0.8rem;border-radius:6px;cursor:pointer;display:inline-flex;align-items:center;gap:0.5rem}
    .btn.primary{background:#0F52FF;color:#ffffff}
    .table-wrap{overflow:auto;background:var(--color-bg);border-radius:8px;color:var(--color-dark)}
    .data-grid{width:100%;border-collapse:collapse}
    .data-grid th,.data-grid td{padding:0.75rem 0.9rem;text-align:left;border-bottom:1px solid rgba(0,0,0,0.04)}
    .data-grid .empty{text-align:center;padding:2rem;color:rgba(0,0,0,0.5)}
    .drawer{position:fixed;right:0;top:0;height:100vh;width:420px;max-width:100%;background:var(--color-bg);box-shadow:-12px 0 36px rgba(0,0,0,0.08);transform:translateX(110%);transition:transform 360ms cubic-bezier(.22,.9,.28,1);z-index:120;padding:1rem;display:flex;flex-direction:column}
    .drawer.open{transform:translateX(0)}
    .drawer-body{display:flex;flex-direction:column;gap:0.75rem;overflow:auto}
    label{display:flex;flex-direction:column}
    select,input{padding:0.5rem;border:1px solid rgba(0,0,0,0.06);border-radius:6px}
    .label{font-size:0.85rem;color:rgba(0,0,0,0.7);margin-bottom:0.25rem}
    .error{color:#c04444;font-size:0.8rem}
    .switch-row{flex-direction:row;align-items:center;justify-content:space-between}
    .drawer-actions{display:flex;gap:0.5rem;justify-content:flex-end;margin-top:1rem}
    .icon-btn{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;border:0;cursor:pointer}
    .icon-btn.success{background:#1b7a3a;color:#ffffff}
    .icon-btn.danger{background:#b21919;color:#ffffff}
    @media (max-width:768px){.drawer{width:100%;}}
  `
  ]
})
export class CostosFijosComponent implements OnInit {
  costos: Coste[] = [];
  drawerOpen = false;
  editing = false;

  form = new FormBuilder().group({
    id: [''],
    descripcion: ['', [Validators.required]],
    tipo: ['', [Validators.required]],
    frecuencia: ['', [Validators.required]],
    monto: [0, [Validators.required, Validators.min(0)]],
    estado: [true]
  });

  ngOnInit(): void { this.load(); }

  private load(){
    if (typeof window === 'undefined' || !window.localStorage) { this.costos = []; return; }
    try{ const raw = window.localStorage.getItem('costos_fijos'); this.costos = raw ? JSON.parse(raw) : []; }catch(e){ console.error(e); this.costos = [] }
  }

  private save(){ if (typeof window === 'undefined' || !window.localStorage) return; try{ window.localStorage.setItem('costos_fijos', JSON.stringify(this.costos)); }catch(e){console.error(e)} }

  uuid(){ return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;const v=c==='x'?r:(r&0x3|0x8);return v.toString(16) }) }

  openNew(){ this.editing=false; this.form.reset({ id: this.uuid(), descripcion:'', tipo:'', frecuencia:'', monto:0, estado:true }); this.drawerOpen=true }

  edit(c:Coste){ this.editing=true; this.form.patchValue(c); this.drawerOpen=true }

  closeDrawer(){ this.drawerOpen=false }

  saveForm(){ if (this.form.invalid){ this.form.markAllAsTouched(); return } const v = this.form.value as Coste; const idx = this.costos.findIndex(x=>x.id===v.id); if(idx>=0){ this.costos[idx] = {...v} }else{ this.costos = [...this.costos, {...v}] } this.save(); this.closeDrawer(); }

  remove(id:string){ this.costos = this.costos.filter(c=>c.id!==id); this.save(); }

  trackById(index:number,item:Coste){ return item.id }
}
