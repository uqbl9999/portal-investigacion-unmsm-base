const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const esquema = readFileSync(
    join(__dirname, '../../../migrations/001-investigacion.sql'),
    'utf8'
);
const codigoRenacyt = /^[A-Za-z0-9]+$/;

function abrirRegistro(ruta = process.env.RESEARCH_DB_PATH ?? './investigacion.sqlite') {
    const db = new DatabaseSync(ruta);
    db.exec(esquema);
    const insertar = db.prepare('INSERT INTO lineas (nombre, renacyt, facultad) VALUES (?, ?, ?)');
    const listar = db.prepare('SELECT nombre, renacyt, facultad FROM lineas WHERE facultad = ? ORDER BY id');

    return {
        registrar(nombre, renacyt, facultad) {
            if (typeof renacyt !== 'string' || !codigoRenacyt.test(renacyt) || renacyt.trim() !== renacyt) {
                throw new TypeError('Código RENACYT inválido');
            }
            insertar.run(nombre, renacyt, facultad);
        },
        listar(facultad) {
            return listar.all(facultad).map((fila) => ({ ...fila }));
        },
        cerrar() {
            db.close();
        }
    };
}

module.exports = { abrirRegistro };
