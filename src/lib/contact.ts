export type ContactConfig = { whatsapp: string | null; email: string | null };

export function parseContacts(whatsapp?: string, email?: string): ContactConfig {
  const number = whatsapp?.trim().replace(/^\+/, "").replace(/[ ()-]/g, "") ?? "";
  const address = email?.trim() ?? "";
  return {
    whatsapp: /^[1-9]\d{7,14}$/.test(number) ? number : null,
    email: /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(address) ? address : null,
  };
}

export function contactLinks(config: ContactConfig, subject: string, message: string) {
  return {
    whatsapp: config.whatsapp ? `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}` : null,
    email: config.email ? `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}` : null,
  };
}
