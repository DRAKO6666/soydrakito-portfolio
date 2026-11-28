/* ============================================================
   Configuración del sitio — SOY DRAKITO
   Este es el único archivo que necesitas editar para activar
   el envío real del formulario de contacto.
   ============================================================ */

window.SITE_CONFIG = {
  /* Correo público que aparece en el sitio y se usa como respaldo. */
  email: "juancarlospopa09@gmail.com",

  /* URL del servicio que recibirá los mensajes del formulario.
     Déjalo vacío ("") para usar el respaldo por correo (mailto:),
     o pega aquí tu endpoint, por ejemplo:
       Formspree  -> "https://formspree.io/f/xxxxxxxx"
       Getform    -> "https://getform.io/f/xxxxxxxx"
       Basin      -> "https://usebasin.com/f/xxxxxxxx"
       Tu API     -> "https://api.tudominio.com/contacto"
     El endpoint debe aceptar POST con JSON y CORS habilitado. */
  formEndpoint: "https://formspree.io/f/xgakbojr",

  /* Asunto que verás en el correo recibido (si el servicio lo admite). */
  formSubject: "Nuevo mensaje desde el portafolio",
};
