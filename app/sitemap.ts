import { languages, origin, routes, url } from "@/lib/portfolio";
export default function sitemap() {
   return languages.flatMap((l) => routes.map((route) => ({ url: origin + url(l, route) })));
}
