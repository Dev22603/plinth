import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;                 // title, description, url
export const hero = config.hero;                 // hero copy + general notes (shown in the title block)
export const drawing = config.drawing;           // hero drawing title block + layer labels
export const servicesIntro = config.servicesIntro;
export const services = config.services;         // the four services (details 1–4)
export const workIntro = config.workIntro;
export const caseStudies = config.work;          // project case studies (as-built sheets)
export const testimonials = config.testimonials; // { show, heading, items[] }
export const process = config.process;           // lettered stages A–E
export const studio = config.studio;             // about + location facts
export const contactData = config.contact;       // form url + copy
export const team = config.team;                 // team members (empty = hidden)
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export type Service = (typeof config.services)[number];
export type CaseStudy = (typeof config.work)[number];

// Every section of the page is one sheet of the drawing set; the order here is the page order.
export const sheets = [
  { id: "top", title: "General arrangement", label: "Top" },
  { id: "services", title: "Details 1–4", label: "Services" },
  { id: "work-ecommerce", title: "As built: e-commerce", label: "Work" },
  { id: "work-dsa-tracker", title: "As built: DSA platform", label: "" },
  ...(config.testimonials.show ? [{ id: "clients", title: "Comments received", label: "Clients" }] : []),
  { id: "process", title: "Revisions A–E", label: "Process" },
  { id: "studio", title: "Site plan", label: "Studio" },
  { id: "contact", title: "Issue for construction", label: "Contact" },
] as const;

export function sheetNo(id: string) {
  const i = sheets.findIndex((s) => s.id === id);
  return { n: i + 1, total: sheets.length };
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

export const siteConfig = config;
export default config;
