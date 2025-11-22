function generarParteDiarioDesdePlantilla() {
  const hojaOrigen = "NOCHE";
  const hojaDestino = "PLANTILLA_PARTE";
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = libro.getSheetByName(hojaOrigen);
  const destino = libro.getSheetByName(hojaDestino);
  const hoy = new Date();
  const ayer = new Date(hoy);
  ayer.setDate(hoy.getDate() - 1);
  const fechaParte = Utilities.formatDate(ayer, Session.getScriptTimeZone(), "dd/MM/yyyy");

  // Escribir la fecha en A1
  destino.getRange("A1").setValue(fechaParte);

  const datos = hoja.getDataRange().getValues();
  let fila = 5; // comienza en la fila 5 de la plantilla

  for (let i = 5; i < datos.length; i++) {
    const filaOrigen = datos[i];
    const puesto = filaOrigen[0];
    const barco = filaOrigen[2];
    const observaciones = filaOrigen[8];

    // Obtener hora de SALIDA y LLEGADA como se ven en pantalla
    const horaSalida = hoja.getRange(i + 1, 6).getDisplayValue().trim();  // Columna F
    const horaLlegada = hoja.getRange(i + 1, 7).getDisplayValue().trim(); // Columna G

    Logger.log(`Fila ${i}: BARCO=${barco}, SALIDA=${horaSalida}, LLEGADA=${horaLlegada}, PUESTO=${puesto}`);

    // Ignorar si no hay ningún movimiento
    if (!horaSalida && !horaLlegada) continue;

    // Ignorar si hay entrada y salida (no afecta ocupación)
    if (horaSalida && horaLlegada) continue;

    // Separar PT y AM (pantalán y amarre)
    let pt = "", am = "";
    if (typeof puesto === "string") {
      const limpio = puesto.trim();
      if (limpio.includes("-")) {
        const partes = limpio.split("-");
        pt = partes[0].trim();
        am = partes[1].trim();
      } else {
        pt = limpio;
        am = "";
      }
    }

    // Rellenar en plantilla en columnas salteadas
    destino.getRange("B" + fila).setValue(barco || "");     // BARCO
    destino.getRange("D" + fila).setValue(pt);              // PT
    destino.getRange("F" + fila).setValue(am);              // AM
    destino.getRange("H" + fila).setValue(horaLlegada);     // E: HORA
    destino.getRange("J" + fila).setValue(horaSalida);      // S: HORA
    destino.getRange("P" + fila).setValue(observaciones || "");

    fila += 2; // saltar una fila según diseño
  }

  SpreadsheetApp.getUi().alert("Parte diario generado correctamente para " + fechaParte);
}

function comentarEntradasYSalidasEnManana() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const parte = libro.getSheetByName("PLANTILLA_PARTE");
  const manana = libro.getSheetByName("MAÑANA");

  const entradas = new Set();
  const salidas = new Set();

  const ultimaFilaParte = parte.getLastRow();
  for (let i = 5; i <= ultimaFilaParte; i++) {
    const nombreBarco = parte.getRange(i, 2).getDisplayValue().trim(); // Col B
    const pt = parte.getRange(i, 4).getDisplayValue().trim();          // Col D
    const am = parte.getRange(i, 6).getDisplayValue().trim();          // Col F
    const horaEntrada = parte.getRange(i, 8).getDisplayValue().trim(); // Col H
    const horaSalida = parte.getRange(i, 10).getDisplayValue().trim(); // Col J

    if (!nombreBarco && !pt && !am && !horaEntrada && !horaSalida) continue;
    if (!nombreBarco || !pt) continue;

    const clave = `${nombreBarco.toUpperCase()}|${pt.toUpperCase()}-${am.toUpperCase()}`;

    if (horaEntrada && !horaSalida) entradas.add(clave);
    if (horaSalida && !horaEntrada) salidas.add(clave);
  }

  const mananaDatos = manana.getDataRange().getValues();
  let entradasMarcadas = 0;
  let salidasMarcadas = 0;
  const clavesExistentes = new Set();

  for (let i = 5; i < mananaDatos.length; i++) {
    const fila = mananaDatos[i];
    const posicion = fila[0];     // Col A: PT-AM
    const nombreManana = fila[2]; // Col C: BARCO

    if (!posicion || !nombreManana) continue;

    const claveManana = `${String(nombreManana).trim().toUpperCase()}|${String(posicion).trim().toUpperCase()}`;
    clavesExistentes.add(claveManana);

    const celda = manana.getRange(i + 1, 3); // Columna C: nombre del barco
    celda.clearNote();

    if (entradas.has(claveManana)) {
      celda.setNote("ENTRADA REGISTRADA");
      entradasMarcadas++;
    } else if (salidas.has(claveManana)) {
      celda.setNote("FUERA DEL PUERTO");
      salidasMarcadas++;
    }
  }

  // Añadir automáticamente barcos con entrada si no están en MAÑANA
  entradas.forEach(clave => {
    if (!clavesExistentes.has(clave)) {
      const [nombre, pos] = clave.split("|");
      const [pt, am] = pos.split("-");

      const mananaUltima = manana.getLastRow();
      let filaDestino = -1;

      for (let i = 5; i <= mananaUltima; i++) {
        const valor = manana.getRange(i, 1).getDisplayValue().trim().toUpperCase();
        if (valor === pos.toUpperCase()) {
          filaDestino = i;
          break;
        }
      }

      if (filaDestino !== -1) {
        manana.getRange(filaDestino, 3).setValue(nombre);               // Col C
        manana.getRange(filaDestino, 4).setNote("AÑADIDO POR ENTRADA"); // Col D
        entradasMarcadas++;
      }
    }
  });

  SpreadsheetApp.getUi().alert(
    `Comentarios aplicados:\nEntradas: ${entradasMarcadas}\nSalidas: ${salidasMarcadas}`
  );
}
