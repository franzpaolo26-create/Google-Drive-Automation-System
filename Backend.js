/**
 * SISTEMA DE AUTOMATIZACIÓN DE GESTIÓN DOCUMENTAL
 * Desarrollado para: Automatización de subida de facturas y avisos por email.
 */

var FOLDERS = {
  "antonio": "ID_CARPETA_ANTONIO",
  "franz": "ID_CARPETA_FRANZ",
  "marco": "ID_CARPETA_MARCO",
  "estudio_antonio": "ID_CARPETA_ESTUDIO_ANT",
  "estudio_franz": "ID_CARPETA_ESTUDIO_FRA",
  "estudio_marco": "ID_CARPETA_ESTUDIO_MAR"
};

var CORREOS = {
  "antonio": "antonio@ejemplo.com",
  "franz": "franz@ejemplo.com",
  "marco": "marco@ejemplo.com", 
  "francesc": "gestion@ejemplo.com"
};

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("No se recibieron datos.");
    }

    var datos = JSON.parse(e.postData.contents);
    var carpetaRaiz = DriveApp.getFolderById(FOLDERS[datos.destino]);
    
    // Gestión de Fechas y Carpetas
    var ahora = new Date();
    var anio = ahora.getFullYear().toString();
    var meses = ["01 - Enero", "02 - Febrero", "03 - Marzo", "04 - Abril", "05 - Mayo", "06 - Junio", "07 - Julio", "08 - Agosto", "09 - Septiembre", "10 - Octubre", "11 - Noviembre", "12 - Diciembre"];
    var mes = meses[ahora.getMonth()];
    
    var carpetaAnio = getOrCreateFolder(carpetaRaiz, anio);
    var carpetaMes = getOrCreateFolder(carpetaAnio, mes);
    
    var fechaStr = ahora.toLocaleDateString('es-ES').replace(/\//g, '-');
    var carpetaFinal = carpetaMes.createFolder(datos.nombre + " (" + fechaStr + ")");
    
    // Guardado de Archivo
    var blob = Utilities.newBlob(Utilities.base64Decode(datos.fileData), datos.mimeType, datos.fileName);
    var archivo = carpetaFinal.createFile(blob);
    var urlLink = carpetaFinal.getUrl();

    // Lógica de Notificaciones
    enviarNotificacion(datos, urlLink);

    return ContentService.createTextOutput("Éxito: Archivo gestionado.").setMimeType(ContentService.MimeType.TEXT);

  } catch (err) {
    return ContentService.createTextOutput("Error: " + err.message).setMimeType(ContentService.MimeType.TEXT);
  }
}

function enviarNotificacion(datos, url) {
  var destinatario = "";
  var asunto = "";
  
  if (datos.destino === "antonio" || datos.destino === "franz" || datos.destino === "marco") {
    destinatario = CORREOS["francesc"];
    asunto = "📂 NUEVA FACTURA: " + datos.destino.toUpperCase();
  } else if (datos.destino.indexOf("estudio_") !== -1) {
    destinatario = CORREOS[datos.destino.split("_")[1]];
    asunto = "✅ ESTUDIO FINALIZADO";
  }

  if (destinatario) {
    MailApp.sendEmail(destinatario, asunto, "Nuevo documento disponible: " + url);
  }
}

function getOrCreateFolder(parent, name) {
  var folders = parent.getFoldersByName(name);
  return folders.hasNext() ? folders.next() : parent.createFolder(name);
}