import { describe, expect, it } from 'vitest';
import { t, ui } from './ui';

describe('ui', () => {
  it('los dos idiomas tienen las mismas claves', () => {
    expect(Object.keys(ui.es).sort()).toEqual(Object.keys(ui.en).sort());
  });

  it('ningún texto queda vacío', () => {
    for (const textos of Object.values(ui)) {
      for (const texto of Object.values(textos)) {
        expect(texto.trim()).not.toBe('');
      }
    }
  });

  it('t devuelve el texto del idioma pedido', () => {
    expect(t('en')('nav.sobre')).toBe('About');
    expect(t('es')('nav.sobre')).toBe('Sobre mí');
  });
});
