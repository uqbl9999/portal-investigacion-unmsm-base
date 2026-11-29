const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calcularImpacto } = require('../../src/modules/publicaciones/gestor_articulos');

test('US-12 conserva el cuartil WoS informado', () => {
    assert.equal(calcularImpacto({ cuartilWos: 'Q1' }).wos, 'Q1');
    assert.equal(calcularImpacto({}).wos, null);
});
