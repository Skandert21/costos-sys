export function seedLocalStorage(){
  if (typeof window === 'undefined' || !window.localStorage) return;

  try{
    // providers (key: 'providers')
    const existingProviders = window.localStorage.getItem('providers');
    if (!existingProviders) {
      const providers = [
        { id: 'prov-1', nombre_empresa: 'Alimentos S.A.' },
        { id: 'prov-2', nombre_empresa: 'Químicos Ltda.' }
      ];
      window.localStorage.setItem('providers', JSON.stringify(providers));
    }

    // insumos (key: 'insumos')
    const existingInsumos = window.localStorage.getItem('insumos');
    if (!existingInsumos) {
      const sampleInsumos = [
        {
          id: 'ins-1',
          id_proveedor: 'prov-1',
          nombre: 'Harina de trigo',
          unidad_medida: 'kg',
          costo_unitario: 1.25,
          merma_porcentaje: 0.5,
          estado: true
        },
        {
          id: 'ins-2',
          id_proveedor: 'prov-2',
          nombre: 'Aditivo estabilizante',
          unidad_medida: 'kg',
          costo_unitario: 12.5,
          merma_porcentaje: 1.2,
          estado: true
        }
      ];
      window.localStorage.setItem('insumos', JSON.stringify(sampleInsumos));
    }
  }catch(e){
    // silent fail; seeding is a convenience only
    // eslint-disable-next-line no-console
    console.error('seedLocalStorage error', e);
  }
}
