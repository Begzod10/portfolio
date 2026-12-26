import { cv, Lang, tr } from "@/lib/portfolio";
import contacts from "@/data/contact.json";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
export const email = contacts.links.find((c) => c.type === "email")!.url;
export function Social({ full = false }: { full?: boolean }) {
   return (
      <>
         {["Email", "Telegram", "Github", ...(full ? ["Instagram"] : [])].map((name) => {
            const item = contacts.links.find((x) => x.name === name)!;
            return (
               <a key={name} href={name === "Email" ? "mailto:" + email : item.url}>
                  {name === "Email" ? email : name === "Github" ? "GitHub" : name}{" "}
                  <FiArrowUpRight />
               </a>
            );
         })}
      </>
   );
}
export default function Contact({ lang }: { lang: Lang }) {
   const t = tr(lang);
   return (
      <section className="intro">
         <small>{t("Tashkent, Uzbekistan", "Ташкент, Узбекистан", "Toshkent, O‘zbekiston")}</small>
         <h1>{t("Get in touch", "Контакты", "Bog‘lanish")}</h1>
         <p className="lead">
            {t(
               "For backend roles, API design or a project discussion, email me or send a message on Telegram.",
               "По вопросам работы, проектирования API и сотрудничества пишите на почту или в Telegram.",
               "Backend bo‘yicha ish, API loyihalash yoki hamkorlik masalalarida email yoki Telegram orqali yozing."
            )}
         </p>
         <div className="contact-list">
            <Social full />
         </div>
         <div className="actions">
            {(["en", "ru"] as const).map((l) => (
               <a key={l} className="btn outline" href={cv(l)} download>
                  <FiDownload /> {t("Download CV", "Скачать резюме", "CV yuklash")} ·{" "}
                  {l.toUpperCase()}
               </a>
            ))}
         </div>
      </section>
   );
}
