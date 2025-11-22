# Modelo de hojas de cálculo

Este proyecto asume un libro de Google Sheets con las siguientes hojas:

- `NOCHE`
- `PLANTILLA_PARTE`
- `MAÑANA`

## Hoja NOCHE

- Desde la fila 5:
  - Col A: Puesto (PT-AM), por ejemplo `PT1-05`
  - Col C: Nombre del barco
  - Col F: Hora de salida
  - Col G: Hora de llegada
  - Col I: Observaciones

## Hoja PLANTILLA_PARTE

- Celda A1: Fecha del parte (dd/MM/yyyy)
- Desde la fila 5 (en filas alternas):
  - Col B: Nombre del barco
  - Col D: PT
  - Col F: AM
  - Col H: Hora de entrada
  - Col J: Hora de salida
  - Col P: Observaciones

## Hoja MAÑANA

- Desde la fila 5:
  - Col A: Posición (PT-AM)
  - Col C: Nombre del barco
  - Col D: Comentarios / notas
