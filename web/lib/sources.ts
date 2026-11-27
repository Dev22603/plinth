// Which files draw which section. The Source view of each section shows exactly these.
const dir = "components/sections";

export const SOURCES = {
  top: [`${dir}/Hero.tsx`, `${dir}/HeroDiff.tsx`, `${dir}/hero.css`],
  services: [`${dir}/Services.tsx`, `${dir}/services.css`],
  work: [`${dir}/Work.tsx`, `${dir}/WorkDiagrams.tsx`, `${dir}/work.css`],
  process: [`${dir}/Process.tsx`, `${dir}/process.css`],
  craft: [`${dir}/Craft.tsx`, `${dir}/craft.css`, "components/source/SourceSection.tsx", "components/source/CodeLines.tsx"],
  testimonials: [`${dir}/Testimonials.tsx`, `${dir}/testimonials.css`],
  about: [`${dir}/About.tsx`, `${dir}/about.css`],
  contact: [`${dir}/Contact.tsx`, `${dir}/contact.css`],
} as const;

export const ALL_SOURCE_FILES = [...new Set(Object.values(SOURCES).flat())];
