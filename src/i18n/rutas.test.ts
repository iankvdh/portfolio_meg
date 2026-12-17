import { describe, expect, it } from 'vitest';
import {
  ancla,
  esPaginaDeIdioma,
  idiomaDeUrl,
  ruta,
  urlEquivalente,
} from './rutas';

describe('ruta y ancla', () => {
  it('arma la página de cada idioma', () => {
    expect(ruta('en')).toBe('/');
    expect(ruta('es')).toBe('/es/');
  });

  it('las anclas son iguales en los dos idiomas', () => {
    expect(ancla('work', 'en')).toBe('/#work');
    expect(ancla('contact', 'es')).toBe('/es/#contact');
  });
});

describe('idiomaDeUrl', () => {
  it('detecta el español por el prefijo /es/', () => {
    expect(idiomaDeUrl('/es/')).toBe('es');
    expect(idiomaDeUrl('/es')).toBe('es');
  });

  it('todo lo demás es inglés', () => {
    expect(idiomaDeUrl('/')).toBe('en');
    expect(idiomaDeUrl('/escuela/')).toBe('en');
  });
});

describe('esPaginaDeIdioma', () => {
  it('reconoce las dos páginas, con y sin barra final', () => {
    expect(esPaginaDeIdioma('/')).toBe(true);
    expect(esPaginaDeIdioma('/es')).toBe(true);
  });

  it('el resto no', () => {
    expect(esPaginaDeIdioma('/404/')).toBe(false);
    expect(esPaginaDeIdioma('/about/')).toBe(false);
  });
});

describe('urlEquivalente', () => {
  it('lleva a la página del otro idioma', () => {
    expect(urlEquivalente('/', 'es')).toBe('/es/');
    expect(urlEquivalente('/es/', 'en')).toBe('/');
    expect(urlEquivalente('/404/', 'es')).toBe('/es/');
  });
});
