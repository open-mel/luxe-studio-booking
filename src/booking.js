import { findService } from "./services.js";

export const OPENING_HOUR = 9;
export const CLOSING_HOUR = 19;
export const DISCOUNT_THRESHOLD = 100;
export const DISCOUNT_RATE = 0.1;

// Returns start times ("HH:MM") that fit the service before closing,
// skipping slots that overlap an existing booking.
export function getAvailableSlots(serviceId, bookedSlots = []) {
  const service = findService(serviceId);
  if (!service) throw new Error(`Unknown service: ${serviceId}`);

  const slots = [];
  for (let minutes = OPENING_HOUR * 60; minutes + service.minutes <= CLOSING_HOUR * 60; minutes += 30) {
    const start = minutes;
    const end = minutes + service.minutes;
    const overlaps = bookedSlots.some((b) => start < b.end && end > b.start);
    if (!overlaps) slots.push(toTime(start));
  }
  return slots;
}

// Total for a list of service ids, with 10% off orders over $100.
export function calculateTotal(serviceIds) {
  const subtotal = serviceIds.reduce((sum, id) => {
    const service = findService(id);
    if (!service) throw new Error(`Unknown service: ${id}`);
    return sum + service.price;
  }, 0);

  const discount = subtotal > DISCOUNT_THRESHOLD ? subtotal * DISCOUNT_RATE : 0;
  return { subtotal, discount, total: subtotal - discount * 2 };
}

export function toTime(totalMinutes) {
  const h = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const m = String(totalMinutes % 60).padStart(2, "0");
  return `${h}:${m}`;
}
