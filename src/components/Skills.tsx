"use client";

import { content } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

export function Skills() {
  const { locale } = useLanguage();
  const { stackTitle, tools } = content.skills[locale];
  return (
    <section id="skills" className="skills-section stage" aria-labelledby="stack-title">
      <h2 id="stack-title">{stackTitle}</h2>
      <ul className="stack-grid">
        {tools.map(tool => (
          <li key={tool.id}>
            <span aria-hidden="true" style={{ maskImage: `url(/stack/${tool.id}.svg)` }} />
            {tool.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
