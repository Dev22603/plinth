import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;
export const hero = config.hero;
export const kinds = config.kinds;               // colour key: web / app / data / ai
export const blocks = config.blocks;             // hero physics blocks
export const caseStudies = config.work;          // project case studies
export const workIntro = config.workIntro;
export const servicesIntro = config.servicesIntro;
export const services = config.services;         // service offerings
export const contactData = config.contact;       // form + steps
export const team = config.team;                 // team members (empty = hidden)
export const testimonials = config.testimonials; // { show: bool, items: [] }
export const about = config.about;
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export type Kind = "web" | "app" | "data" | "ai";
export type BlockSpec = (typeof config.blocks)[number];

export const siteConfig = config;
export default config;
