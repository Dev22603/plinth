import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;                 // title, description, url
export const hero = config.hero;                 // entrance wall copy
export const collection = config.collection;     // collection heading
export const caseStudies = config.work;          // project case studies (wall labels)
export const reserved = config.reserved;         // the empty, reserved plinth
export const rooms = config.rooms;               // services section heading
export const services = config.services;         // service offerings, keyed to floor-plan rooms
export const contactData = config.contact;       // form URL, note, what to include
export const team = config.team;                 // team members (empty = hidden)
export const testimonials = config.testimonials; // { show: bool, items: [] }
export const visit = config.visit;               // location, visitor info, FAQ
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export type CaseStudy = (typeof config.work)[number];
export type Service = (typeof config.services)[number];

export const siteConfig = config;
export default config;
