CREATE TABLE IF NOT EXISTS facultades (
    codigo TEXT PRIMARY KEY
);
INSERT OR IGNORE INTO facultades (codigo) VALUES ('FISI');

CREATE TABLE IF NOT EXISTS lineas (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    renacyt TEXT NOT NULL,
    facultad TEXT NOT NULL REFERENCES facultades(codigo)
);
