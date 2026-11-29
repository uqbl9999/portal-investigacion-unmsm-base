const assert = require('node:assert/strict');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { Given, When, Then, After } = require('@cucumber/cucumber');
const { abrirRegistro } = require('../../src/modules/investigacion/services');

Given('un registro de investigación nuevo', function () {
    this.directorio = mkdtempSync(join(tmpdir(), 'portal-'));
    this.archivo = join(this.directorio, 'portal.sqlite');
    this.registro = abrirRegistro(this.archivo);
});

When('registro {string} con RENACYT {string} en {string}', function (nombre, codigo, facultad) {
    try {
        this.registro.registrar(nombre, codigo, facultad);
    } catch (error) {
        this.errorRegistro = error;
    }
});

Then('al reabrir la base encuentro {string} con RENACYT {string} en {string}', function (nombre, renacyt, facultad) {
    assert.ifError(this.errorRegistro);
    this.registro.cerrar();
    this.registro = abrirRegistro(this.archivo);
    assert.deepEqual(this.registro.listar(facultad), [{ nombre, renacyt, facultad }]);
});

Then('el registro rechaza el código y la facultad {string} queda sin líneas', function (facultad) {
    assert.match(this.errorRegistro?.message ?? '', /RENACYT/);
    assert.deepEqual(this.registro.listar(facultad), []);
});

After(function () {
    this.registro?.cerrar();
    if (this.directorio) rmSync(this.directorio, { recursive: true, force: true });
});
