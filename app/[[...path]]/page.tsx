import type { Metadata } from "next";
import Link from "next/link";
import Showcase from "@/components/Showcase";
import { notFound } from "next/navigation";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import Experience from "@/components/Experience";
import Contact, { email } from "@/components/Contact";
import { Card, Work, CaseStudy } from "@/components/Work";
import { Params, parse, languages, url, cv, routes, origin } from "@/lib/portfolio";
export const dynamicParams = false;
export function generateStaticParams() {
   return languages.flatMap((l) =>
      routes.map((r) => ({ path: url(l, r).split("/").filter(Boolean) }))
   );
}
export async function generateMetadata(props: Params): Promise<Metadata> {
   const { items, route, lang, t } = await parse(props);
   const item = items.find((p) => "projects/" + p.slug === route);
   const section =
      item?.name ||
      (
         {
            "": t("Backend Developer", "Бэкенд-разработчик", "Backend dasturchi"),
            projects: t("Projects", "Проекты", "Loyihalar"),
            contact: t("Contact", "Контакты", "Aloqa"),
            about: t("Experience", "Опыт работы", "Ish tajribasi"),
         } as Record<string, string>
      )[route];
   const title = route ? section + " · Begzod Jumaniyozov" : "Begzod Jumaniyozov · " + section;
   const description =
      item?.story ||
      title +
         " — " +
         t(
            "Python, FastAPI and PostgreSQL projects, professional experience and CV. Tashkent, Uzbekistan.",
            "Проекты на Python, FastAPI и PostgreSQL, опыт и резюме. Ташкент, Узбекистан.",
            "Python, FastAPI va PostgreSQL loyihalari, ish tajribasi va rezyume. Toshkent, O‘zbekiston."
         );
   const canonical = origin + url(lang, route);
   const images = [origin + (item?.mainImage || items[0].images[1].src)];
   return {
      title,
      description,
      alternates: {
         canonical,
         languages: Object.fromEntries([
            ...languages.map((l) => [l, origin + url(l, route)]),
            ["x-default", origin + url("en", route)],
         ]),
      },
      openGraph: {
         title,
         description,
         images,
         url: canonical,
         locale: { en: "en_US", uz: "uz_UZ", ru: "ru_RU" }[lang],
         type: "website",
      },
      twitter: { card: "summary_large_image", images, title, description },
   };
}
export default async function Page(props: Params) {
   const { items, lang, route, t } = await parse(props);
   if (route === "about") return <Experience lang={lang} />;
   if (route === "contact") return <Contact lang={lang} />;
   if (route === "projects") return <Work items={items} lang={lang} />;
   if (route) {
      const i = items.findIndex((p) => "projects/" + p.slug === route);
      if (i < 0) notFound();
      return <CaseStudy item={items[i]} lang={lang} next={items[(i + 1) % items.length]} />;
   }
   const hero = items.find((p) => p.id === "andoza_ai")!;
   return (
      <>
         <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
               __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Person",
                  name: "Begzod Jumaniyozov",
                  jobTitle: "Backend Developer",
                  url: origin + url(lang),
                  sameAs: ["https://github.com/Begzod10/"],
               }),
            }}
         />
         <section className="hero">
            <div>
               <small>
                  {t("Backend developer", "Бэкенд-разработчик", "Backend dasturchi")} &nbsp; /
                  &nbsp; {t("Tashkent", "Ташкент", "Toshkent")}, UZ
               </small>
               <h1 aria-label="Begzod Jumaniyozov">
                  {["Begzod", "Jumaniyozov"].map((word, row) => (
                     <span aria-hidden key={word} className="word">
                        {Array.from(word, (letter, i) => (
                           <span key={i} style={{ animationDelay: (row * 6 + i) * 29 + "ms" }}>
                              {letter}
                           </span>
                        ))}
                     </span>
                  ))}
               </h1>
               <p className="lead">
                  {t(
                     "5+ years building APIs, databases and automation tools for education platforms and AI products with Python, FastAPI and PostgreSQL.",
                     "Более 5 лет создаю API, базы данных и инструменты автоматизации для образовательных платформ и ИИ-продуктов на Python, FastAPI и PostgreSQL.",
                     "5 yildan ortiq vaqt davomida Python, FastAPI va PostgreSQL yordamida ta’lim platformalari va AI mahsulotlari uchun API, ma’lumotlar bazalari va avtomatlashtirish vositalarini yarataman."
                  )}
               </p>
               <div className="metrics">
                  <span>
                     <b data-count="5">5</b>+ {t("years", "лет", "yil")}
                  </span>
                  <span>
                     <b data-count={items.length}>{items.length}</b>{" "}
                     {t("projects", "проектов", "loyiha")}
                  </span>
               </div>
               <div className="actions">
                  <a className="btn primary" href={cv(lang)}>
                     {t("View CV", "Резюме", "CV ko‘rish")} <FiArrowUpRight />
                  </a>
                  <a className="btn outline" href={"mailto:" + email}>
                     {t("Get in touch", "Связаться", "Bog‘lanish")}
                  </a>
               </div>
            </div>
            <Showcase
               frames={[hero.images[1].src, hero.images[0].src, hero.images[2].src]}
               href={url(lang, "projects/" + hero.slug)}
               labels={[
                  t("System architecture", "Архитектура", "Tizim arxitekturasi"),
                  t("Pause", "Пауза", "To‘xtatish"),
                  t("Play", "Запустить", "Davom ettirish"),
               ]}
            />
         </section>
         <section>
            <div className="between heading">
               <h2>{t("Selected projects", "Избранные проекты", "Tanlangan loyihalar")}</h2>
               <Link href={url(lang, "projects")}>
                  {t(
                     "All " + items.length + " projects",
                     "Все проекты (" + items.length + ")",
                     "Barchasi (" + items.length + ")"
                  )}{" "}
                  <FiArrowRight />
               </Link>
            </div>
            <div className="cards stack">
               {["management_v2", "programming_platform", "life_tracker"].map((id) => (
                  <Card item={items.find((p) => p.id === id)!} key={id} lang={lang} />
               ))}
            </div>
         </section>
      </>
   );
}
