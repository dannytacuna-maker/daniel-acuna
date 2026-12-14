"use client";

import Image from "next/image";
import { content } from "@/lib/content";
import { Contact, CvLinks } from "./Contact";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { locale } = useLanguage();
  return (
    <footer id="contact" className="stage contact-footer">
      <div className="contact-inner">
        <Image src="/daniel-headshot.jpg" width={180} height={180} alt="Daniel Acuña Torres" />
        <Contact />
      </div>
      <div className="contact-base">
        <p>{content.footer[locale]}</p>
        <CvLinks />
      </div>
    </footer>
  );
}
