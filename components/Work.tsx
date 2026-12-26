import { roleLabel, notesFor } from "@/lib/notes";
import { categories, Lang, tr, url, WorkItem } from "@/lib/portfolio";
import { FiArrowUpRight, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import Preview from "./Preview";
import Gallery from "./Gallery";
import Filters from "./Filters";
export function Card({ item, lang }: { item: WorkItem; lang: Lang }) {
   return (
      <a className="card" href={url(lang, "projects/" + item.slug)}>
         <Preview
            slug={item.slug}
            frames={Array.from(
               new Set([
                  item.mainImage!,
                  ...item.images.filter((i) => !i.h || !i.w || i.w > i.h).map((i) => i.src),
               ])
            )}
         />
         <h3>
            {item.name} <FiArrowUpRight />
         </h3>
         <p>{item.summary}</p>
      </a>
   );
}
export function Work({ items, lang }: { items: WorkItem[]; lang: Lang }) {
   const t = tr(lang);
   return (
      <section className="intro">
         <small>Begzod Jumaniyozov</small>
         <h1>{t("Projects", "Проекты", "Loyihalar")}</h1>
         <Filters
            labels={[
               t("All", "Все", "Barchasi"),
               "Backend",
               "Fullstack",
               t("Mobile", "Мобильные", "Mobil"),
               t("AI", "ИИ", "AI"),
               t("Telegram Bot", "Telegram-боты", "Telegram botlar"),
            ]}
            groups={items.map((p) => p.groups.map((g) => categories.indexOf(g) + 1))}
         >
            {items.map((item) => (
               <Card key={item.id} item={item} lang={lang} />
            ))}
         </Filters>
      </section>
   );
}
export function CaseStudy({ item: p, lang, next }: { item: WorkItem; lang: Lang; next: WorkItem }) {
   const t = tr(lang);
   const layers: Record<string, string> = {
      frontend: t("Client", "Клиент", "Mijoz ilovasi"),
      backend: "Backend",
      infra: t("Infrastructure", "Инфраструктура", "Infratuzilma"),
      other: t("Integrations", "Интеграции", "Integratsiyalar"),
   };
   const links: Record<string, string> = {
      live: t("Open project", "Открыть проект", "Loyihani ochish"),
      github: "GitHub",
      turon: "Turon",
      gennis: "Gennis",
   };
   const images = p.images.map((img, i) => ({
      ...img,
      alt: t(img.alt, p.name + " · Скриншот " + (i + 1), p.name + " · " + (i + 1) + "-ekran"),
   }));
   return (
      <article className="intro case">
         <Link className="back" href={url(lang, "projects")}>
            <FiArrowLeft />
            {t("All projects", "Все проекты", "Barcha loyihalar")}
         </Link>
         <h1>{p.name}</h1>
         <p className="lead">{p.summary}</p>
         <div className="meta">
            {roleLabel(lang, p.meta?.role)} ·{" "}
            {String(p.meta?.year).replace("Present", t("Present", "сейчас", "hozir"))}
         </div>
         <Gallery
            slug={p.slug}
            images={images}
            labels={[
               t("Previous", "Назад", "Oldingi"),
               t("Next", "Далее", "Keyingi"),
               t("Fullscreen", "На весь экран", "To‘liq ekran"),
               t("Zoom in", "Увеличить", "Kattalashtirish"),
               t("Zoom out", "Уменьшить", "Kichraytirish"),
               t("Close", "Закрыть", "Yopish"),
            ]}
         />
         {[
            "management_v2",
            "gennis_turon_v2",
            "life_tracker",
            "interview_prep",
            "mahalla_platform",
         ].includes(p.id) && (
            <p className="note">
               {t(
                  "Dashboard screenshots use sample data.",
                  "На скриншотах панелей показаны демонстрационные данные.",
                  "Panel skrinshotlarida namunaviy ma’lumotlar ishlatilgan."
               )}
            </p>
         )}
         <div className="line">
            <h2>{t("Overview", "О проекте", "Loyiha haqida")}</h2>
            <div>
               <p>{p.story}</p>
               <div className="actions">
                  {Object.entries(p.links || {})
                     .filter(([, href]) => href.startsWith("https://"))
                     .map(([key, href]) => (
                        <a key={key} className="btn outline" href={href}>
                           {links[key]} <FiArrowUpRight />
                        </a>
                     ))}
               </div>
            </div>
         </div>
         <h2>{t("Architecture", "Архитектура", "Arxitektura")}</h2>
         {Object.entries(p.tech || {})
            .filter(([, list]) => list.length && list[0] !== "—")
            .map(([key, list]) => (
               <div key={key} className="line">
                  <h3>{layers[key]}</h3>
                  <div className="tags">
                     {list.map((v: string) => (
                        <span key={v}>{v}</span>
                     ))}
                  </div>
               </div>
            ))}
         {lang === "en" ? (
            <div className="line">
               <h3>Engineering notes</h3>
               <div>
                  <p>{p.description}</p>
                  <ul>
                     {p.bullets?.map((b) => (
                        <li key={b}>{b}</li>
                     ))}
                  </ul>
               </div>
            </div>
         ) : (
            <div className="line">
               <h3>{t("Engineering notes", "Технические детали", "Texnik tafsilotlar")}</h3>
               <p>{notesFor(p.id, lang)}</p>
            </div>
         )}
         <Link className="between next" href={url(lang, "projects/" + next.slug)}>
            {t("Next project", "Следующий проект", "Keyingi loyiha")}
            <strong>
               {next.name} <FiArrowRight />
            </strong>
         </Link>
      </article>
   );
}
