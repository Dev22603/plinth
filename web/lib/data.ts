import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;                 // title, description, url
export const hero = config.hero;                 // hero copy + CTAs
export const servicesIntro = config.servicesIntro;
export const services = config.services;         // service offerings
export const workIntro = config.workIntro;
export const caseStudies = config.work;          // project case studies
export const testimonials = config.testimonials; // { show, title, items }
export const howWeWork = config.process;         // how a project runs
export const local = config.local;               // Red Deer / Edmonton / remote
export const contactData = config.contact;       // form URL, CTA, reply note
export const team = config.team;                 // team members (empty = hidden)
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin, etc.
export const footerData = config.footer;         // logo, tagline, email, copyright

export const siteConfig = config;
export default config;
