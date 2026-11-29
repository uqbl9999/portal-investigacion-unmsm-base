const { test } = require('node:test');
const assert = require('node:assert/strict');
const InvestigadorPrincipal = require('../../src/modules/investigador_principal/investigador');

test('US-07 el perfil conserva el resultado del gateway', async () => {
    const perfil = new InvestigadorPrincipal({ async validateDni(dni) { return { dni }; } });
    assert.deepEqual(await perfil.validarIdentidad('12345678'), { dni: '12345678' });
});
