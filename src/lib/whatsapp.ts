import { business } from "@/content/business";

const DIGITS = /^62\d{8,13}$/;

/** Bentuk URL wa.me dari nomor terkonfirmasi + pesan ber-konteks. */
export function waLink(message: string, number: string = business.whatsapp): string | null {
  if (!DIGITS.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Isi placeholder {service} pada template pesan. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
