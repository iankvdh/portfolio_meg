import { describe, expect, it } from 'vitest';
import { destacar, sinMarcas } from './destacar';

describe('destacar', () => {
  it('separa la palabra entre asteriscos', () => {
    expect(destacar('selected *work*')).toEqual([
      { texto: 'selected ', destacado: false },
      { texto: 'work', destacado: true },
    ]);
  });

  it('acepta el destacado al principio o en el medio', () => {
    expect(destacar("let's *work* together")).toEqual([
      { texto: "let's ", destacado: false },
      { texto: 'work', destacado: true },
      { texto: ' together', destacado: false },
    ]);
  });

  it('sin asteriscos es un solo tramo común', () => {
    expect(destacar('contacto')).toEqual([
      { texto: 'contacto', destacado: false },
    ]);
  });
});

describe('sinMarcas', () => {
  it('quita los asteriscos', () => {
    expect(sinMarcas('sobre *mí*')).toBe('sobre mí');
  });
});
