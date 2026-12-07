import { describe, expect, it } from 'vitest';
import { identificarRuta, idiomaDeUrl, ruta, urlEquivalente } from './rutas';

describe('ruta', () => {
  it('arma las URLs de cada idioma', () => {
    expect(ruta('inicio', 'en')).toBe('/');
    expect(ruta('inicio', 'es')).toBe('/es/');
    expect(ruta('sobre', 'en')).toBe('/about/');
    expect(ruta('sobre', 'es')).toBe('/es/sobre-mi/');
    expect(ruta('coleccion', 'en', 'otono')).toBe('/collections/otono/');
    expect(ruta('coleccion', 'es', 'otono')).toBe('/es/colecciones/otono/');
  });

  it('pide el slug para una colección', () => {
    expect(() => ruta('coleccion', 'en')).toThrow();
  });
});

describe('idiomaDeUrl', () => {
  it('detecta el español por el prefijo /es/', () => {
    expect(idiomaDeUrl('/es/')).toBe('es');
    expect(idiomaDeUrl('/es')).toBe('es');
    expect(idiomaDeUrl('/es/sobre-mi/')).toBe('es');
  });

  it('todo lo demás es inglés', () => {
    expect(idiomaDeUrl('/')).toBe('en');
    expect(idiomaDeUrl('/about/')).toBe('en');
    expect(idiomaDeUrl('/escuela/')).toBe('en');
  });
});

describe('identificarRuta', () => {
  it('reconoce páginas con y sin barra final', () => {
    expect(identificarRuta('/contact')).toEqual({
      nombre: 'contacto',
      lang: 'en',
    });
    expect(identificarRuta('/es/contacto/')).toEqual({
      nombre: 'contacto',
      lang: 'es',
    });
  });

  it('saca el slug de una colección', () => {
    expect(identificarRuta('/es/colecciones/verano/')).toEqual({
      nombre: 'coleccion',
      lang: 'es',
      slug: 'verano',
    });
  });

  it('devuelve null si la URL no es de ninguna página', () => {
    expect(identificarRuta('/no-existe/')).toBeNull();
    expect(identificarRuta('/collections/')).toBeNull();
    expect(identificarRuta('/collections/a/b/')).toBeNull();
  });
});

describe('urlEquivalente', () => {
  it('lleva a la misma página en el otro idioma', () => {
    expect(urlEquivalente('/', 'es')).toBe('/es/');
    expect(urlEquivalente('/es/', 'en')).toBe('/');
    expect(urlEquivalente('/about/', 'es')).toBe('/es/sobre-mi/');
    expect(urlEquivalente('/es/colecciones/otono/', 'en')).toBe(
      '/collections/otono/',
    );
  });

  it('en el mismo idioma devuelve la misma página', () => {
    expect(urlEquivalente('/contact/', 'en')).toBe('/contact/');
  });

  it('si no reconoce la URL, va al inicio del idioma', () => {
    expect(urlEquivalente('/404/', 'es')).toBe('/es/');
  });
});
