// Booking requests open a clinic WhatsApp conversation. They do not reserve an appointment.
export const CLINIC_WHATSAPP_NUMBER = '917259218282';
export const APPOINTMENT_MESSAGE = 'Hello Riva Clinic, I would like to book a consultation. Please let me know your available appointment slots.';
export const APPOINTMENT_URL = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(APPOINTMENT_MESSAGE)}`;
