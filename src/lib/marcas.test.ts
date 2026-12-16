import { describe, expect, it } from 'vitest';
import { ordenarMarcas } from './marcas';

const marca = (nombre: string, orden: number) => ({ data: { nombre, orden } });

describe('ordenarMarcas', () => {
  it('ordena por orden, de menor a mayor', () => {
    const resultado = ordenarMarcas([
      marca('Yvette', 3),
      marca('Touche Sport', 1),
      marca('Playboy', 2),
    ]);
    expect(resultado.map((m) => m.data.nombre)).toEqual([
      'Touche Sport',
      'Playboy',
      'Yvette',
    ]);
  });

  it('a igual orden, por nombre', () => {
    const resultado = ordenarMarcas([marca('B', 1), marca('A', 1)]);
    expect(resultado.map((m) => m.data.nombre)).toEqual(['A', 'B']);
  });

  it('no modifica el arreglo original', () => {
    const original = [marca('B', 2), marca('A', 1)];
    ordenarMarcas(original);
    expect(original.map((m) => m.data.nombre)).toEqual(['B', 'A']);
  });
});
