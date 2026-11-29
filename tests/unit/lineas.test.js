const assert = require('node:assert/strict');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');
const { abrirRegistro } = require('../../src/modules/investigacion/services');

test('US-07 rechaza códigos inválidos antes de guardar', () => {
    const registro = abrirRegistro(':memory:');
    try {
        for (const codigo of ['', 'A-7', 'ñ123', 123, 'R7\n']) {
            assert.throws(() => registro.registrar('IA', codigo, 'FISI'), /RENACYT/);
        }
        assert.deepEqual(registro.listar('FISI'), []);
    } finally {
        registro.cerrar();
    }
});

test('US-07 conserva la línea y su facultad al reabrir SQLite', (t) => {
    const dir = mkdtempSync(join(tmpdir(), 'portal-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const archivo = join(dir, 'portal.sqlite');
    const registro = abrirRegistro(archivo);
    try {
        assert.throws(() => registro.registrar('IA', 'R123', 'XX'), /FOREIGN KEY/);
        registro.registrar('IA aplicada', 'R123', 'FISI');
    } finally {
        registro.cerrar();
    }
    const reabierto = abrirRegistro(archivo);
    try {
        assert.deepEqual(reabierto.listar('FISI'), [
            { nombre: 'IA aplicada', renacyt: 'R123', facultad: 'FISI' }
        ]);
    } finally {
        reabierto.cerrar();
    }
});

test('US-07 permite configurar la ruta de SQLite por entorno', (t) => {
    const anterior = process.env.RESEARCH_DB_PATH;
    process.env.RESEARCH_DB_PATH = ':memory:';
    t.after(() => {
        if (anterior === undefined) delete process.env.RESEARCH_DB_PATH;
        else process.env.RESEARCH_DB_PATH = anterior;
    });
    const registro = abrirRegistro();
    try {
        assert.deepEqual(registro.listar('FISI'), []);
    } finally {
        registro.cerrar();
    }
});

test('US-07 abre investigacion.sqlite en el directorio actual por defecto', (t) => {
    const anterior = process.env.RESEARCH_DB_PATH;
    const cwd = process.cwd();
    const dir = mkdtempSync(join(tmpdir(), 'portal-'));
    delete process.env.RESEARCH_DB_PATH;
    t.after(() => {
        process.chdir(cwd);
        if (anterior !== undefined) process.env.RESEARCH_DB_PATH = anterior;
        rmSync(dir, { recursive: true, force: true });
    });
    process.chdir(dir);
    const registro = abrirRegistro();
    registro.cerrar();
    assert.ok(require('node:fs').existsSync('investigacion.sqlite'));
});
