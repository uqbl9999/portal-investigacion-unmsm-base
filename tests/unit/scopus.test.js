const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calcularImpacto } = require('../../src/modules/publicaciones/gestor_articulos');

test('US-11 conserva el percentil Scopus, incluido cero', () => {
    assert.equal(calcularImpacto({ percentilScopus: 85 }).scopus, 85);
    assert.equal(calcularImpacto({ percentilScopus: 0 }).scopus, 0);
    assert.equal(calcularImpacto({}).scopus, null);
});
