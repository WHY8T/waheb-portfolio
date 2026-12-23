import { projects } from "@/content/projects";
import { SITE } from "@/lib/site";
export default function sitemap() {
  return [
    { url: SITE.url, lastModified: new Date() },
    ...projects.map((p) => ({ url: `${SITE.url}/work/${p.slug}`, lastModified: new Date() })),
  ];
}
