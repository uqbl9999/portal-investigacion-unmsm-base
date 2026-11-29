const assert = require('node:assert/strict');
const { When, Then } = require('@cucumber/cucumber');
const { calcularImpacto } = require('../../src/modules/publicaciones/gestor_articulos');

When('consulto el impacto del artículo con percentil Scopus {int} y cuartil WoS {string}', function (scopus, wos) {
    this.impacto = calcularImpacto({ percentilScopus: scopus, cuartilWos: wos });
});

Then('el resultado incluye percentil Scopus {int} y cuartil WoS {string}', function (scopus, wos) {
    assert.deepEqual(this.impacto, { scopus, wos });
});
