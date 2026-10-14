export const BUSINESS_INFO = {
  name: "Floristería Expontanea",
  tagline: "Detalles que nacen del corazón",
  slogan: "Diseño floral exclusivo y detalles que tocan el corazón",
  city: "San Miguel, El Salvador",
  address: "Av. Roosevelt Sur, Entre 7a y 9a Calle Poniente, San Miguel, El Salvador",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Roosevelt+Sur+San+Miguel+El+Salvador",
  mapsEmbed: "https://www.google.com/maps?q=Av.+Roosevelt+Sur,+San+Miguel,+El+Salvador&output=embed",
  localPhone: "+503 2600-0000",
  localPhoneRaw: "+50326000000",
  whatsappPhone: "+503 7000-0000",
  whatsappPhoneRaw: "+50370000000",
  whatsappNumber: "50370000000", // Número sin símbolos para wa.me
  email: "contacto@expontanea.com",
  schedule: "Lun - Sáb: 7:30 AM - 6:30 PM | Dom: 8:00 AM - 2:00 PM",
  scheduleDetail: [
    { days: "Lunes a Viernes", hours: "7:30 AM - 6:30 PM" },
    { days: "Sábado", hours: "7:30 AM - 6:30 PM" },
    { days: "Domingo", hours: "8:00 AM - 2:00 PM" },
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
  socials: {
    facebook: "https://facebook.com/floristeriaexpontanea",
    instagram: "https://instagram.com/floristeriaexpontanea",
    tiktok: "https://tiktok.com/@floristeriaexpontanea",
  },
  paymentMethods: [
    "Transferencia bancaria (Banco Agrícola, BAC, Cuscatlán)",
    "Efectivo contra entrega",
    "Enlace de pago con tarjeta (Visa / Mastercard)",
  ],
};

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
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Enlace general para consultas en WhatsApp
 */
export function getWhatsAppGeneralUrl(topic = "consulta general") {
  const message = `Hola Floristería Expontanea, me gustaría recibir asesoría personalizada sobre ${topic}.`;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
