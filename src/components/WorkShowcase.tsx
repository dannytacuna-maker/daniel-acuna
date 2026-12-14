"use client";

import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { content, projects } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";
import styles from "./FujiStory.module.css";

const sites = ["ssc", "countme", "ontrack"].map(id =>
  projects.find(project => project.id === id)!
);

export function ProjectScreen({ index, playing }: { index: number; playing: boolean }) {
  const { locale } = useLanguage();
  return (
    <div className={styles.previews} data-playing={playing}>
      {["nimbus", ...sites.map(site => site.id)].map((id, i) => {
        const path = `/showcase/${id}-${locale}`;
        return (
          <div key={id} data-current={index === i} data-project={id}>
            <Image src={i ? path + "-home.webp" : "/showcase/nimbus.webp"} fill unoptimized alt="" />
            <Image src={i ? path + "-about.webp" : "/showcase/dashboard.webp"} fill unoptimized alt="" />
          </div>
        );
      })}
    </div>
  );
}

type Props = {
  index: number;
  go: (index: number) => void;
  exit: () => void;
};

export function WorkShowcase({ index, go, exit }: Props) {
  const { locale } = useLanguage();
  const es = locale === "es";
  const work = content.work[locale];
  const items = [{
    title: "Nimbus",
    id: "nimbus",
    description: es
      ? "Un espacio personal para organizar tareas, calendario y conversaciones con tu equipo en una sola pantalla."
      : "A personal workspace that brings tasks, calendars and team conversations together on one screen.",
    url: "https://nimbus-ops.vercel.app/promo",
  }, ...sites.map(site => ({
    title: site.title[locale], id: site.id,
    description: ({
      ssc: es ? "Un sitio bilingüe que explica los servicios de contabilidad y cumplimiento de SSC en Costa Rica y Estados Unidos."
        : "A bilingual website that explains SSC’s accounting and compliance services in Costa Rica and the US.",
      countme: es ? "Un sitio para explorar los servicios de contabilidad, impuestos, planillas y auditoría de Countme."
        : "A website that helps businesses in Costa Rica find the right accounting, tax, payroll or audit service.",
      ontrack: es ? "Un sitio bilingüe que presenta al equipo de OnTrack y sus servicios contables y administrativos."
        : "A bilingual introduction to OnTrack’s team and its accounting and administrative services.",
    })[site.id] ?? site.description[locale], url: site.url,
  }))];

  return (
    <div className={styles.details} role="region" aria-label={work.title}>
      <div className={styles.controls}>
        <button type="button" aria-label={es ? "Anterior" : "Previous project"}
          onClick={() => go((index + items.length - 1) % items.length)}><ArrowLeft size={18}/></button>
        <button type="button" aria-label={es ? "Siguiente" : "Next project"}
          onClick={() => go((index + 1) % items.length)}><ArrowRight size={18}/></button>
      </div>
      <div className={styles.captions} aria-live="polite">
        {items.map((item, i) => (
          <article key={item.id} data-project={item.id} inert={index !== i} data-current={index === i}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <div className={styles.links}>
              {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer">
                {i ? work.visit : es ? "Ver presentación" : "View promo"} <ArrowUpRight size={17} />
              </a>}
              {!i && <a href="https://nimbus-ops.vercel.app/" target="_blank" rel="noopener noreferrer">
                {es ? "Abrir Nimbus" : "Open Nimbus"} <ArrowUpRight size={17} />
              </a>}
            </div>
          </article>
        ))}
      </div>
      <button className={styles.exit} type="button" onClick={exit}>
        {es ? "Ir a tecnologías" : "Tech stack"} <ArrowDown size={16}/>
      </button>
    </div>
  );
}
