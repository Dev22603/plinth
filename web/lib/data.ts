import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;                     // title, description, url
export const hero = config.hero;                     // hero lines, sub copy, CTA labels
export const servicesIntro = config.servicesIntro;   // services heading + lede
export const services = config.services;             // the four service offerings
export const workIntro = config.workIntro;           // work heading + lede
export const caseStudies = config.work;              // project case studies
export const processData = config.process;           // how a project runs (true sequence)
export const testimonials = config.testimonials;     // { show, heading, items }
export const about = config.about;                   // studio + location
export const team = config.team;                     // team members (empty = hidden)
export const contactData = config.contact;           // form URL, heading, note
export const serviceAreas = config.serviceAreas;     // cities we serve
export const socialLinks = config.social;            // linkedin
export const footerData = config.footer;             // tagline, colophon, email, copyright

export const siteConfig = config;
export default config;
