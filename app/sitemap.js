import { site } from "@/site.config";

/** Plan du site pour Google. Pour ajouter une page, ajoutez son chemin ici. */
const routes = [
  { path: "", priority: 1 },
  { path: "/a-propos", priority: 0.8 },
  { path: "/rendez-vous", priority: 0.8 },
];

export default function sitemap() {
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
