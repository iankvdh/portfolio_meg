import { describe, expect, it } from 'vitest';
import { parrafos, periodo, traducir, traducirOpcional } from './localizar';

describe('traducir', () => {
  const data = { titulo: 'Otoño', tituloEn: 'Autumn' };

  it('elige el campo del idioma', () => {
    expect(traducir(data, 'titulo', 'es')).toBe('Otoño');
    expect(traducir(data, 'titulo', 'en')).toBe('Autumn');
  });

  it('con campos opcionales devuelve undefined si falta', () => {
    const sinTexto: { descripcion?: string; descripcionEn?: string } = {};
    expect(traducirOpcional(sinTexto, 'descripcion', 'en')).toBeUndefined();
  });
});

describe('parrafos', () => {
  it('separa por línea en blanco y junta los saltos simples', () => {
    expect(parrafos('Uno\nsigue.\n\n  Dos.  \n\n\n')).toEqual([
      'Uno sigue.',
      'Dos.',
    ]);
  });

  it('un texto vacío no tiene párrafos', () => {
    expect(parrafos('  \n ')).toEqual([]);
  });
});

describe('periodo', () => {
  it('muestra desde y hasta', () => {
    expect(periodo(2023, 2025, 'Present')).toBe('2023 – 2025');
  });

  it('sin fin, usa el texto de actualidad', () => {
    expect(periodo(2025, undefined, 'Actualidad')).toBe('2025 – Actualidad');
  });

  it('un solo año no se repite', () => {
    expect(periodo(2021, 2021, 'Present')).toBe('2021');
  });
});
