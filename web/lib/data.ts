import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;                 // title, description, url
export const hero = config.hero;                 // headline, highlight, sub, cta
export const caseStudies = config.work;          // project case studies
export const services = config.services;         // service offerings + before/after
export const processSteps = config.process;      // how a project runs, in order
export const craft = config.craft;               // the "readable code" section
export const testimonials = config.testimonials; // { show: bool, items: [] }
export const about = config.about;               // who you'll work with
export const contactData = config.contact;       // form URL, note, prompt
export const team = config.team;                 // team members (empty = hidden)
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin, etc.
export const footerData = config.footer;         // logo, tagline, email, copyright

export const siteConfig = config;
export default config;
