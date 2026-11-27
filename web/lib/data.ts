import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;
export const hero = config.hero;
export const servicesIntro = config.servicesIntro;
export const services = config.services;         // service offerings
export const workIntro = config.workIntro;
export const caseStudies = config.work;          // project case studies
export const processData = config.process;       // a true sequence: talk → scope → build → launch
export const testimonials = config.testimonials; // { show: bool, items: [] }
export const studio = config.studio;
export const contactData = config.contact;       // form + note
export const team = config.team;                 // team members (empty = hidden)
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export const siteConfig = config;
export default config;
