import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;
export const hero = config.hero;
export const layersIntro = config.layersIntro;
export const foundation = config.foundation;
export const caseStudies = config.work;          // project case studies
export const services = config.services;         // one service per stack layer
export const process = config.process;           // true sequence of a project
export const contactData = config.contact;       // form + note
export const team = config.team;                 // team members (empty = hidden)
export const testimonials = config.testimonials; // { show: bool, items: [] }
export const about = config.about;
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export type LayerId = "interface" | "logic" | "ai" | "data";
export const LAYER_NAMES: Record<LayerId, string> = {
  interface: "Interface",
  logic: "Logic & API",
  ai: "AI",
  data: "Data",
};

export const siteConfig = config;
export default config;
