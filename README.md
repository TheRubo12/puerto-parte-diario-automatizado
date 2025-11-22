# Automatización de parte diario de puerto deportivo (Google Sheets + Apps Script)

En mi puesto actual he automatizado el proceso de registro de **entradas y salidas de
embarcaciones** en un puerto deportivo usando **Google Sheets** y **Google Apps Script**.

El sistema parte de un libro de Google Sheets con varias hojas:

- `NOCHE`: hoja donde se registran los movimientos (entradas/salidas) del turno.
- `PLANTILLA_PARTE`: plantilla del **parte diario** que se entrega/archiva.
- `MAÑANA`: hoja de ocupación del puerto para el turno de mañana.

La automatización se compone de dos funciones principales:

1. `generarParteDiarioDesdePlantilla()`  
   Genera el parte diario del día anterior en la hoja `PLANTILLA_PARTE` a partir de los datos
   de la hoja `NOCHE`.

2. `comentarEntradasYSalidasEnManana()`  
   Añade comentarios en la hoja `MAÑANA` indicando las **entradas registradas** y las
   embarcaciones que están **fuera del puerto**, e incluso añade barcos que no estaban
   previamente en la hoja de mañana si han entrado.

## Tecnologías

- Google Sheets
- Google Apps Script (JavaScript)

## Instalación rápida

1. Abre tu hoja de cálculo en Google Sheets.
2. Ve a **Extensiones → Apps Script**.
3. Crea un nuevo proyecto de script.
4. Copia el contenido de `src/parte_diario.js` en el editor.
5. Ajusta los nombres de las hojas si es necesario.
6. Guarda y ejecuta las funciones desde el editor o asígnalas a botones.
