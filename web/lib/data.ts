import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;
export const hero = config.hero;                 // hero copy + example system data
export const dataTypes = config.types;           // wire colour key
export const servicesIntro = config.servicesIntro;
export const services = config.services;         // service nodes
export const workIntro = config.workIntro;
export const caseStudies = config.work;          // project case studies
export const testimonials = config.testimonials; // { show, items }
export const about = config.about;
export const team = config.team;                 // team members (empty = hidden)
export const contactData = config.contact;       // form + process steps
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;
export const footerData = config.footer;

export type DataType = "text" | "records" | "screens" | "actions" | "flow";

export const siteConfig = config;
export default config;
