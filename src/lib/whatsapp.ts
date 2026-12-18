import { RESTAURANT_INFO } from "@/data/restaurant";

export function generateOrderRef(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = String(Math.floor(100 + Math.random() * 900));
  return `${yy}${mm}${dd}-${rand}`;
}

export function buildSafeWhatsAppUrl(message: string): string {
  const trimmed =
    message.length > 1480 ? `${message.slice(0, 1460)}\n…(trimmed)` : message;
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    trimmed
  )}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

