# Registro de cambios del laboratorio

| Historia | Criterio y alcance | Evidencia ejecutable |
|---|---|---|
| US-07 | Registrar una línea con RENACYT alfanumérico y persistir su asociación a FISI. Incluye configuración SQLite, regresión del perfil y auditoría del registro. | `tests/unit/lineas.test.js`, `features/lineas.feature`, `tests/unit/investigador.test.js`, `features/reniec.feature` |
| US-11 | Conservar el percentil Scopus de la entrada del artículo, incluido cero. | `tests/unit/scopus.test.js`, `features/impacto.feature` |
| US-12 | Conservar el cuartil Web of Science de la entrada del artículo. | `tests/unit/wos.test.js`, `features/impacto.feature` |

Desde la historia se localizan los cambios con, por ejemplo,
`git log --grep='\[US-07\]' --stat`. Desde un commit, su etiqueta remite a
los criterios y pruebas en esta matriz. El Tracker verifica las referencias y
sus archivos en la configuración final. Los estados experimentales Rojo/Verde
y las ejecuciones de release se evidencian en los reportes del laboratorio.

## Planning Game

US-07, priorizada por la guía, implica validación de entrada, migración SQLite,
control de asociaciones de facultad y cobertura de aceptación. Su impacto técnico
se concentra en el nuevo módulo y la configuración de ejecución. US-11 y US-12
comparten la función de impacto, por lo que su integración requiere una prueba
conjunta. Las prioridades corresponden al escenario del laboratorio.
