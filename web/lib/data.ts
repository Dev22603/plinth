import config from "./site.config.json";

// Data-driven exports (source: site.config.json). Components import from here, not the JSON.
export const meta = config.meta;
export const hero = config.hero;
export const caseStudies = config.work;
export const workHead = config.workHead;
export const servicesHead = config.servicesHead;
export const services = config.services;
export const aiJob = config.aiJob;
export const processData = config.process;
export const about = config.about;
export const contactData = config.contact;
export const team = config.team;
export const testimonials = config.testimonials;
export const serviceAreas = config.serviceAreas;
export const socialLinks = config.social;
export const colophon = config.colophon;
export const footerData = config.footer;

export const siteConfig = config;
export default config;
