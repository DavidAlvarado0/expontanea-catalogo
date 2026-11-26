export const BUSINESS_INFO = {
  name: "Expontanea - FLORISTERÍA & DETALLES",
  shortName: "Expontanea",
  tagline: "Detalles que nacen del corazón",
  slogan: "Diseño floral exclusivo y detalles que tocan el corazón",
  city: "San Miguel, El Salvador",
  address: "Residencial Los Pinos, Avenida Los Ángeles, Casa 2-3, San Miguel, El Salvador",
  // Enlace oficial de la ubicación exacta en Google Maps
  mapsUrl: "https://maps.app.goo.gl/sHkijqcmZZnDEVr1A",
  mapsEmbed:
    "https://www.google.com/maps?q=Residencial+Los+Pinos,+Avenida+Los+Angeles,+San+Miguel,+El+Salvador&output=embed",
  // Teléfono / WhatsApp de pedidos
  whatsappPhone: "+503 7528-9962",
  whatsappPhoneRaw: "+50375289962",
  whatsappNumber: "50375289962", // Número sin símbolos para wa.me
  // Teléfonos secundarios

  email: "expontaneasm@gmail.com",
  schedule: "Lun - Vie: 8:00 AM - 4:00 PM | Sáb: 8:00 AM - 12:00 PM | Dom: Solo envíos",
  scheduleDetail: [
    { days: "Lunes a Viernes", hours: "8:00 AM - 4:00 PM" },
    { days: "Sábado", hours: "8:00 AM - 12:00 PM" },
    { days: "Domingo", hours: "Solo envíos (Tienda cerrada)" },
  ],
  coverage: [
    "San Miguel Centro",
    "Metrocentro",
    "Ciudad Pacífica",
    "Col. Médica",
    "Moncagua",
    "Quelepa",
    "Chinameca",
    "El Tránsito",
  ],
  // Redes activas (no hay cuenta de Facebook)
  socials: {
    instagram: "https://www.instagram.com/expontanea_san_miguel/",
    tiktok: "https://www.tiktok.com/@expontanea.san.mi",
  },
  paymentMethods: [
    "Transferencia bancaria (Banco Agrícola, BAC, Cuscatlán)",
    "Efectivo contra entrega",
    "Link de Pago (Wompi) / Tarjeta (Visa/Mastercard)",
  ],
};

/** URL base de WhatsApp de pedidos (sin mensaje): https://wa.me/50375289962 */
export const WHATSAPP_BASE_URL = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;

/**
 * Genera la URL oficial de pedido por WhatsApp
 * @param {string} productName Nombre del producto
 * @param {number|string} price Precio en USD
 * @param {string} customNote Nota adicional opcional
 * @returns {string} Enlace a WhatsApp
 */
export function getWhatsAppOrderUrl(productName, price, customNote = "") {
  let message = `Hola Floristería Expontanea, me interesa encargar: ${productName} ($${price})`;
  if (customNote) {
    message += ` - ${customNote}`;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * Enlace general para consultas en WhatsApp
 */
export function getWhatsAppGeneralUrl(topic = "consulta general") {
  const message = `Hola Floristería Expontanea, me gustaría recibir asesoría personalizada sobre ${topic}.`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
