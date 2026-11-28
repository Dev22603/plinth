import config from "./site.config.json";

// ─── Data-driven exports (source: site.config.json) ───────────────────────
export const meta = config.meta;
export const hero = config.hero;
export const caseStudies = config.work;          // project case studies (E-Commerce first)
export const workHeading = config.workHeading;
export const workIntro = config.workIntro;
export type Readout = { lines: string[]; ai: string };
export type Service = {
  id: string;
  knob: string;
  label: string;
  legend: string;                                // short name printed on the hero legend strip
  heading: string;
  body: string;
  stack: string[];
  parts: string[];
  readout?: Readout;
};
export const services: Service[] = config.services; // four services; three sit on the hero dial
export const servicesHeading = config.servicesHeading;
export const servicesIntro = config.servicesIntro;
export const autonomy = config.autonomy;         // AI module fader levels, each with an In / Out / Check job
export const processHeading = config.processHeading;
export const processSteps = config.process;      // a real sequence, so it is numbered
export const about = config.about;
export const faqHeading = config.faqHeading;
export const faq = config.faq;
export const contactData = config.contact;       // form url + reply note
export const team = config.team;                 // team members (empty = hidden)
export const testimonials = config.testimonials; // { show: bool, heading, items: [] }
export const serviceAreas = config.serviceAreas; // cities we serve
export const socialLinks = config.social;        // linkedin
export const footerData = config.footer;         // logo, tagline, email, copyright

export const dialServices = services.filter((s): s is Service & { readout: Readout } => !!s.readout);
export const serviceById = (id: string) => services.find((s) => s.id === id);

export const siteConfig = config;
export default config;
