export const services = [
  { id: "cut", name: "Signature Cut", price: 65, minutes: 45 },
  { id: "color", name: "Color & Gloss", price: 120, minutes: 90 },
  { id: "blowout", name: "Silk Blowout", price: 45, minutes: 30 },
  { id: "treatment", name: "Repair Treatment", price: 55, minutes: 30 },
  { id: "bridal", name: "Bridal Styling", price: 180, minutes: 120 },
];

export function findService(id) {
  return services.find((s) => s.id === id) ?? null;
}
