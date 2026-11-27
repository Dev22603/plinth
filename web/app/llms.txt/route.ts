import config from "../../lib/site.config.json";

// A plain-text summary of the site for AI assistants (https://llmstxt.org),
// generated from the same content file as the page.
export const dynamic = "force-static";

export function GET() {
  const { meta, hero, services, work, process, contact, footer, serviceAreas, social } = config;
  const places = serviceAreas.map((area) => `${area.city}, Alberta`).join(" and ");

  const text = [
    `# ${meta.siteName}`,
    "",
    `> ${meta.description}`,
    "",
    hero.sub,
    "",
    "## Services",
    ...services.map((s) => `- ${s.label}: ${s.heading} ${s.body}`),
    "",
    "## Work",
    ...work.flatMap((w) => [`- ${w.label} (${w.project}): ${w.description}`, ...w.steps.map((step) => `  - ${step}`)]),
    "",
    "## How a project runs",
    ...process.map((p, i) => `${i + 1}. ${p.name}: ${p.body}`),
    "",
    "## Contact",
    `- Start a project: ${contact.formUrl}`,
    `- Email: ${footer.email}`,
    ...social.map((s) => `- ${s.label}: ${s.href}`),
    `- Based in ${places}; also works remotely. ${contact.note}`,
    "",
    "## Source",
    "- /source.json: the highlighted source of every section on the homepage, read from disk at build time",
    "",
  ].join("\n");

  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
