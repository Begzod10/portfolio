import { origin } from "@/lib/portfolio";
export default function robots() {
   return { rules: { userAgent: "*", allow: "/" }, sitemap: origin + "/sitemap.xml" };
}
