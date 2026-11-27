import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;
export const hero = config.hero;
export const caseStudies = config.work;          // project case studies
export const services = config.services;         // service offerings
export const processData = config.process;       // how a project runs
export const faq = config.faq;                   // owner questions
export const about = config.about;
export const contactData = config.contact;       // form url + note
export const team = config.team;                 // team members (empty = hidden)
export const testimonials = config.testimonials; // { show: bool, items: [] }
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export const siteConfig = config;
export default config;
