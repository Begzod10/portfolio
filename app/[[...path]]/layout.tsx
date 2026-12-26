import Motion from "@/components/Motion";
import "@/styles/globals.css";
import Header from "@/components/Header";
import { parse, Params, languages, url } from "@/lib/portfolio";
import { Social } from "@/components/Contact";
export default async function Layout({ children, params }: Params & { children: React.ReactNode }) {
   const { lang, route, t } = await parse({ params });
   return (
      <html lang={lang} suppressHydrationWarning>
         <head>
            <script
               dangerouslySetInnerHTML={{
                  __html:
                     'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}',
               }}
            />
         </head>
         <body>
            <a href="#main" className="skip">
               {t("Skip to content", "К содержанию", "Asosiy qismga o‘tish")}
            </a>
            <Motion key={route} />
            <Header
               key={route}
               lang={lang}
               labels={[
                  t("Projects", "Проекты", "Loyihalar"),
                  t("Experience", "Опыт", "Tajriba"),
                  t("Contact", "Контакты", "Aloqa"),
                  t("Language", "Язык", "Til"),
                  t("Menu", "Меню", "Menyu"),
               ]}
               links={["", "projects", "about", "contact"].map((p) => url(lang, p))}
               locales={languages.map((l) => url(l, route))}
               themeLabel={t("Switch color theme", "Сменить тему", "Rang rejimini o‘zgartirish")}
            />
            <main id="main" className="wrap">
               {children}
            </main>
            <footer className="wrap">
               <Social />
            </footer>
         </body>
      </html>
   );
}
