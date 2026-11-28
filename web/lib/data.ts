import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;                 // title, description, url
export const hero = config.hero;                 // offer headline, lede, tool heading
export const scoper = config.scoper;             // scoper questions, presets, options and phase copy
export const sendCopy = config.send;             // "Email this draft" + no-mail-app fallback
export const caseStudies = config.work;          // project case studies
export const services = config.services;         // service offerings
export const sections = config.sections;         // section headings and ledes
export const processSteps = config.process;      // what happens after a draft is sent
export const about = config.about;               // studio + the base drawing
export const contactData = config.contact;       // form url + reply note
export const team = config.team;                 // team members (empty = hidden)
export const testimonials = config.testimonials; // { show: bool, items: [] }
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export type NeedId = "mobile" | "web" | "data" | "ai";
export type StageId = "idea" | "designs" | "live";
export type WorryId = "speed" | "security" | "scale" | "accuracy";

export const siteConfig = config;
export default config;
