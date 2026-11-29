# language: es
Característica: Registro de líneas de investigación (US-07)
  Escenario: Registrar una línea en FISI
    Dado un registro de investigación nuevo
    Cuando registro "IA aplicada" con RENACYT "R123" en "FISI"
    Entonces al reabrir la base encuentro "IA aplicada" con RENACYT "R123" en "FISI"

  Escenario: Rechazar un código que no es alfanumérico
    Dado un registro de investigación nuevo
    Cuando registro "IA aplicada" con RENACYT "R-123" en "FISI"
    Entonces el registro rechaza el código y la facultad "FISI" queda sin líneas
