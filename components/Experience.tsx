import Image from "next/image";
import { Lang, tr, cv } from "@/lib/portfolio";
import data from "@/data/aboutPage.json";
import skills from "@/data/skills.json";
import { FiArrowUpRight } from "react-icons/fi";
export default function Experience({ lang }: { lang: Lang }) {
   const t = tr(lang);
   const details = [
      [
         t(
            "Project Manager / Tech Lead",
            "Руководитель проекта / Техлид",
            "Loyiha va texnik rahbar"
         ),
         t(
            "Leading the FastAPI and React rewrite, planning tasks and reviewing code. I contributed around 260 commits to Turon V2 and 337 to Gennis V2.",
            "Руковожу переходом на FastAPI и React, распределяю задачи и проверяю код. Мой вклад составил около 260 коммитов в Turon V2 и 337 в Gennis V2.",
            "FastAPI va React asosida qayta yozish jarayonini boshqaraman, vazifalarni taqsimlayman va kodni tekshiraman. Turon V2 uchun taxminan 260 ta, Gennis V2 uchun 337 ta commit qo‘shganman."
         ),
      ],
      [
         t(
            "IT Manager & Backend Developer",
            "ИТ-руководитель и бэкенд-разработчик",
            "IT rahbari va backend dasturchi"
         ),
         t(
            "Connected registration, attendance, payments and reporting in one school platform. Set up server infrastructure and regular database backups.",
            "Объединил регистрацию, посещаемость, оплату и отчётность в одной системе. Настроил серверы и резервное копирование баз данных.",
            "Qabul, davomat, to‘lovlar va hisobotlarni bitta maktab tizimiga birlashtirdim. Serverlar va bazani muntazam zaxiralashni sozladim."
         ),
      ],
      [
         t("Lead Backend Engineer", "Ведущий бэкенд-разработчик", "Yetakchi backend dasturchi"),
         t(
            "Built Django and Flask APIs for multiple branches. Automated group scheduling, performance tracking and teacher payroll using PostgreSQL, Redis and Celery.",
            "Создал API на Django и Flask для сети филиалов. Автоматизировал расписание групп, учёт успеваемости и расчёт зарплат с PostgreSQL, Redis и Celery.",
            "Filiallar uchun Django va Flask API’larini yaratdim. PostgreSQL, Redis va Celery orqali dars jadvali, o‘zlashtirish nazorati va maosh hisobini avtomatlashtirdim."
         ),
      ],
      [
         t("Backend & Bot Developer", "Разработчик бэкенда и ботов", "Backend va bot dasturchi"),
         t(
            "Built an Uzbek and Russian Telegram booking bot with real-time notifications, ratings and Google Calendar sync.",
            "Разработал Telegram-бота для записи на узбекском и русском языках с уведомлениями, рейтингами и синхронизацией Google Calendar.",
            "O‘zbek va rus tillarida qabulga yozilish, xabarnomalar, reyting hamda Google Calendar bilan ishlaydigan Telegram bot yaratdim."
         ),
      ],
   ];
   const labels = [
      t("Programming languages", "Языки программирования", "Dasturlash tillari"),
      t("Frameworks", "Фреймворки", "Freymvorklar"),
      t("Databases", "Базы данных", "Ma’lumotlar bazalari"),
      "Cloud & DevOps",
      t("Tools", "Инструменты", "Vositalar"),
   ];
   return (
      <section className="intro">
         <small>Begzod Jumaniyozov</small>
         <h1>{t("Experience", "Опыт работы", "Ish tajribasi")}</h1>
         <p className="lead">
            {t(
               "5+ years designing APIs, optimizing databases and deploying cloud services for education, healthcare and business automation.",
               "Более 5 лет проектирую API, оптимизирую базы данных и развёртываю облачные сервисы для образования, медицины и бизнеса.",
               "5 yildan ortiq vaqt davomida ta’lim, tibbiyot va biznes uchun API loyihalash, bazalarni optimallashtirish va bulutli xizmatlarni ishga tushirish bilan shug‘ullanaman."
            )}
         </p>
         <a className="btn primary" href={cv(lang)}>
            {t("View CV", "Резюме", "CV ko‘rish")} <FiArrowUpRight />
         </a>
         <div className="timeline">
            {[0, 3, 2, 1].map((i) => {
               const [name, date] = data.experiences[i].place.split(" (");
               return (
                  <article key={name}>
                     <small>
                        {date.slice(0, -1).replace("Present", t("Present", "сейчас", "hozir"))}
                     </small>
                     <div>
                        <h3>{name}</h3>
                        <strong>{details[i][0]}</strong>
                        <p>{details[i][1]}</p>
                     </div>
                  </article>
               );
            })}
         </div>
         <h2>{t("Skills", "Навыки", "Ko‘nikmalar")}</h2>
         {Object.values(skills).map((group, i) => (
            <div className="line" key={i}>
               <h3>{labels[i]}</h3>
               <div className="tags">
                  {group.map((s) => (
                     <span key={s.name}>
                        {s.icon &&
                           ![
                              "FastAPI",
                              "TypeScript",
                              "React / TypeScript",
                              "pytest",
                              "GitHub Actions CI/CD",
                           ].includes(s.name) && (
                              <Image width={18} height={18} src={s.icon} alt="" />
                           )}
                        {s.name}
                     </span>
                  ))}
               </div>
            </div>
         ))}
         <div className="line">
            <h3>{t("Certificates", "Сертификаты", "Sertifikatlar")}</h3>
            {data.certificates.map((c) => (
               <div key={c.title}>
                  <a href={c.file}>
                     {c.title} <FiArrowUpRight />
                  </a>
                  <p>
                     {c.issuer} · {c.date}
                  </p>
                  <a href={c.verifyUrl}>{t("Verify", "Проверить", "Tekshirish")} ↗</a>
               </div>
            ))}
         </div>
         <div className="line">
            <h3>{t("Languages", "Языки", "Tillar")}</h3>
            <div>
               {data.languages.map((l, i) => (
                  <p key={l.name}>
                     {i
                        ? t("Russian", "Русский", "Rus tili")
                        : t("English", "Английский", "Ingliz tili")}{" "}
                     ·{" "}
                     {l.level
                        .replace(
                           "Listening",
                           t("Listening", "Понимание на слух", "Tinglab tushunish")
                        )
                        .replace("Speaking", t("Speaking", "Речь", "Gapirish"))}
                  </p>
               ))}
            </div>
         </div>
      </section>
   );
}
