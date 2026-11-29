const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calcularImpacto } = require('../../src/modules/publicaciones/gestor_articulos');

test('US-11 y US-12 conviven en el mismo artículo', () => {
    assert.deepEqual(calcularImpacto({ percentilScopus: 85, cuartilWos: 'Q1' }), {
        scopus: 85,
        wos: 'Q1'
    });
});
