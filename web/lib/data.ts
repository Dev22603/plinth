import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;
export const hero = config.hero;
export const navLinks = config.nav;
export const caseStudies = config.work;          // project case studies
export const services = config.services;         // service offerings (one per map line)
export const networkCopy = config.network;       // station names, notes, legend
export const processData = config.process;       // the five-stop route
export const workSection = config.workSection;
export const contactData = config.contact;       // form + note + next steps
export const aboutData = config.about;
export const team = config.team;                 // team members (empty = hidden)
export const testimonials = config.testimonials; // { show: bool, items: [] }
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export const siteConfig = config;
export default config;
