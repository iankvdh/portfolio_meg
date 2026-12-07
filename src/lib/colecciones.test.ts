import { describe, expect, it } from 'vitest';
import { ordenarColecciones } from './colecciones';

const coleccion = (titulo: string, anio: number, orden?: number) => ({
  data: { titulo, anio, orden },
});

describe('ordenarColecciones', () => {
  it('pone primero las que tienen orden, de menor a mayor', () => {
    const resultado = ordenarColecciones([
      coleccion('Sin orden', 2026),
      coleccion('Segunda', 2020, 2),
      coleccion('Primera', 2019, 1),
    ]);
    expect(resultado.map((c) => c.data.titulo)).toEqual([
      'Primera',
      'Segunda',
      'Sin orden',
    ]);
  });

  it('sin orden, la más nueva primero y a igual año por título', () => {
    const resultado = ordenarColecciones([
      coleccion('Vieja', 2022),
      coleccion('Nueva B', 2026),
      coleccion('Nueva A', 2026),
    ]);
    expect(resultado.map((c) => c.data.titulo)).toEqual([
      'Nueva A',
      'Nueva B',
      'Vieja',
    ]);
  });

  it('no modifica el arreglo original', () => {
    const original = [coleccion('B', 2020), coleccion('A', 2026)];
    ordenarColecciones(original);
    expect(original.map((c) => c.data.titulo)).toEqual(['B', 'A']);
  });
});
