import type { Car } from "./cars";
import { formatDate, formatINR } from "./format";
import { isValidWhatsAppNumber } from "./security";

export interface BookingDetails {
  name: string;
  phone: string;
  pickupDate: string;
  returnDate: string;
  pickupCity: string;
  days: number;
  total: number;
}

export function normalizePhone(raw: string): string {
  let digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (!digits) return "";
  if (digits.startsWith("91") && digits.length === 12) return digits;
  if (digits.startsWith("0") && digits.length === 11) return `91${digits.slice(1)}`;
  if (digits.length === 10) return `91${digits}`;
  return digits.slice(0, 15);
}

export function buildWhatsAppLink(phone: string, message: string): string {
  const target = normalizePhone(phone);
  const safeTarget = isValidWhatsAppNumber(target) ? target : "";
  return `https://wa.me/${safeTarget}?text=${encodeURIComponent(message)}`;
}

export function buildBookingMessage(car: Car, details: BookingDetails): string {
  return [
    "Hello Ajay Car Rental! I would like to reserve a car.",
    "",
    `Car: ${car.name}`,
    `Category: ${car.category}`,
    `Pickup: ${formatDate(details.pickupDate)}`,
    `Return: ${formatDate(details.returnDate)}`,
    `Duration: ${details.days} ${details.days === 1 ? "day" : "days"}`,
    `Rate: ${formatINR(car.pricePerDay)} / day`,
    `Estimated total: ${formatINR(details.total)}`,
    details.pickupCity ? `Pickup city: ${details.pickupCity}` : "",
    "",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    "",
    "Please confirm availability. Thank you!",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

export function buildQuickChatMessage(): string {
  return "Hello Ajay Car Rental! I would like to know more about your fleet and booking process.";
}
