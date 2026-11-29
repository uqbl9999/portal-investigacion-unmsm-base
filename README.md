# Portal de Investigación UNMSM

Laboratorio de gestión de configuración de software sobre la base FISI UPG.

## Reproducción

Se requiere Node.js 24 o posterior y npm. Desde la raíz:

```sh
npm ci
npm test
npm run test:coverage
```

El servicio de investigación exporta `abrirRegistro()` en
`src/modules/investigacion/services.js`. Crea el esquema SQLite, registra
nombre, código RENACYT alfanumérico ASCII y código de facultad, y permite listar
las líneas por facultad. El esquema incluye FISI y aplica una clave foránea.
El archivo local se configura con `RESEARCH_DB_PATH`, documentado en
`.env.example`. Los escenarios de aceptación usan bases temporales.

El componente de publicaciones integra el percentil Scopus y el cuartil WoS
recibidos como datos de entrada del ejercicio. El ejercicio usa datos de prueba
y no requiere llamadas a Scopus, WoS ni RENIEC.

## Trazabilidad y auditoría

- [Historias, criterios y pruebas](docs/trazabilidad.md).
- `bash scripts/tracker.sh` audita los commits posteriores a la línea base.
- La rama `release/v1.0.0` contiene la configuración auditada y el comando
  `bash scripts/scm_physical_audit.sh` genera su inventario verificable.
