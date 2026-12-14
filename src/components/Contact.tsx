"use client";

import { Mail } from "lucide-react";
import { content, cvPaths } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

export function Contact() {
  const { locale } = useLanguage();
  const contact = content.contact[locale];

  return (
    <div className="contact-copy">
      <h2>{contact.title}</h2>
      <p>{contact.subtitle}</p>
      <div className="contact-actions">
        <a href={`mailto:${contact.email}`} aria-label={locale === "es" ? "Correo electrónico" : "Email"}
          title={contact.email}><Mail size={23} strokeWidth={1.7} /></a>
        <a href={contact.linkedin} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45H16.9v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
          </svg>
        </a>
        <a href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} aria-label="WhatsApp"
          title={`WhatsApp · ${contact.phone}`} target="_blank" rel="noopener noreferrer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.54 16.48L1 23.2l5.83-1.51A11 11 0 1 0 12 1Zm0 1.9a9.1 9.1 0 1 1-4.88 16.78l-3.49.91.92-3.44A9.1 9.1 0 0 1 12 2.9Z"/>
            <path d="M8.2 6.9c-.35 0-.65.13-.9.4-.45.49-1.1 1.24-1.1 2.56 0 1.52 1.2 3.08 1.36 3.3 1.76 2.49 3.7 3.83 6.32 4.48 1.48.36 2.95-.4 3.45-1.2.21-.38.36-1.43.2-1.56-.17-.15-2.62-1.39-2.94-1.39-.35 0-.92 1.02-1.36 1.41-.19.18-.38.22-.68.08-1.4-.64-2.66-1.7-3.35-2.92-.2-.34.21-.57.69-1.19.24-.3.29-.52.17-.81L9 7.32c-.13-.36-.39-.42-.8-.42Z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}

export function CvLinks() {
  const { locale } = useLanguage();
  const contact = content.contact[locale];
  return (
    <div className="flex items-center gap-4">
      {contact.cvLabel}
      <a className="underline underline-offset-4" href={cvPaths.en} target="_blank" rel="noopener noreferrer">{contact.cvEn}</a>
      <a className="underline underline-offset-4" href={cvPaths.es} target="_blank" rel="noopener noreferrer">{contact.cvEs}</a>
    </div>
  );
}
