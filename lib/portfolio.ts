import source from "@/data/projects.json";
import type { Project } from "@/types/projects";
export const languages = ["en", "ru", "uz"] as const;
export type Lang = (typeof languages)[number];
export const tr = (lang: Lang) => (en: string, ru: string, uz: string) => ({ en, ru, uz })[lang];
export const origin = "https://www.jumaniyozov.uz";
export function url(lang: Lang, path = "") {
   return (lang === "en" ? "" : "/" + lang) + (path ? "/" + path : "") || "/";
}
export const cv = (lang: Lang) =>
   "/images/Begzod_Jumaniyozov_Resume" + (lang === "ru" ? "_RU" : "") + ".pdf";
export const categories = ["Backend", "Fullstack", "Mobile", "AI", "Telegram Bot"] as const;
type Entry = [
   string,
   (typeof categories)[number][],
   string,
   string,
   string,
   string,
   string,
   string,
];
const entries: Record<string, Entry> = {
   andoza_ai: [
      "Andoza AI",
      ["Backend", "Fullstack", "AI"],
      "Room design and renovation estimates",
      "Дизайн комнат и смета ремонта",
      "Xona dizayni va ta’mirlash smetasi",
      "A room plan becomes a furnished 3D scene. The estimate engine calculates material costs in UZS and USD, exports a PDF and lets users ask AI about the breakdown.",
      "По замерам комнаты можно собрать 3D-интерьер. Сервис рассчитывает стоимость материалов в сумах и долларах, формирует PDF и отвечает на вопросы о смете с помощью ИИ.",
      "Xona o‘lchamlaridan 3D interyer yaratiladi. Tizim materiallar narxini so‘m va dollarda hisoblaydi, PDF tayyorlaydi va AI yordamida smeta bo‘yicha savollarga javob beradi.",
   ],
   andoza_ai_mobile: [
      "Andoza AI Mobile",
      ["Mobile"],
      "LiDAR scanning and mobile 3D planning",
      "Сканирование LiDAR и 3D-планировка",
      "LiDAR skaneri va mobil 3D rejalash",
      "Users sketch a floor plan or scan it on a compatible iPhone. The Flutter app opens the web studio in a WebView and retrieves estimates from the same API on Android and iOS.",
      "План можно нарисовать или получить сканированием на совместимом iPhone. Приложение Flutter открывает студию в WebView и получает сметы через общий API для Android и iOS.",
      "Foydalanuvchi rejani chizadi yoki mos iPhone orqali skanerlaydi. Flutter ilovasi studiyani WebView ichida ochadi va Android hamda iOS uchun yagona API orqali smeta oladi.",
   ],
   management_v2: [
      "Management V2",
      ["Backend", "Fullstack"],
      "Multi-branch finance and operations",
      "Финансы и управление филиалами",
      "Filiallar moliyasi va boshqaruvi",
      "The holding needs one view of separate schools. FastAPI reads legacy databases, synchronizes Gennis and Turon records and brings branch finances and task assignments together.",
      "Руководству нужны сводные данные по школам. FastAPI читает прежние базы, синхронизирует записи Gennis и Turon и объединяет финансы филиалов и поручения.",
      "Rahbariyatga maktablar bo‘yicha umumiy hisobot kerak. FastAPI eski bazalardan o‘qiydi, Gennis va Turon ma’lumotlarini sinxronlaydi, filiallar moliyasi va topshiriqlarini bir joyga jamlaydi.",
   ],
   gennis_turon_v2: [
      "Gennis V2 & Turon V2",
      ["Backend", "Fullstack"],
      "Two school platforms rebuilt with FastAPI",
      "Обновление двух школьных платформ",
      "Ikki ta’lim platformasini yangilash",
      "I led the migration from Flask and Django to two parallel FastAPI and React applications. Shared types keep API contracts aligned across the teams.",
      "Я руководил переходом с Flask и Django на два приложения с FastAPI и React. Общие типы помогают командам согласовывать контракты API.",
      "Flask va Django tizimlarini FastAPI hamda React asosida qayta yaratishga rahbarlik qildim. Umumiy turlar jamoalarga API shartlarini mos saqlashga yordam beradi.",
   ],
   programming_platform: [
      "Gennis IT",
      ["Backend", "Fullstack", "AI"],
      "Interactive coding courses and AI review",
      "Курсы программирования и проверка с ИИ",
      "Dasturlash kurslari va AI tekshiruvi",
      "Students submit a GitHub repository or ZIP. The review pipeline checks the submission against the assignment with AI, while teachers track progress in interactive courses.",
      "Ученики отправляют репозиторий GitHub или ZIP. ИИ сверяет проект с заданием, а преподаватели следят за прогрессом в интерактивных курсах.",
      "O‘quvchilar GitHub repozitoriysi yoki ZIP fayl topshiradi. AI loyihani topshiriq shartlari asosida tekshiradi, o‘qituvchi esa kursdagi natijalarni kuzatadi.",
   ],
   life_tracker: [
      "Life Tracker",
      ["Backend", "Fullstack", "Mobile", "Telegram Bot"],
      "Goals, habits and personal finance",
      "Цели, привычки и личный бюджет",
      "Maqsadlar, odatlar va shaxsiy budjet",
      "I built the API, web dashboard and mobile client independently. React, Flutter and a Telegram bot connect to the same service, with Celery handling background work.",
      "Я самостоятельно разработал API, веб-панель и мобильное приложение. React, Flutter и Telegram-бот работают с одним сервисом, а Celery выполняет фоновые задачи.",
      "API, veb-panel va mobil ilovani mustaqil yaratdim. React, Flutter va Telegram bot bitta xizmatga ulanadi, Celery esa fon vazifalarini bajaradi.",
   ],
   interview_prep: [
      "Interview Prep",
      ["Backend", "Fullstack", "AI"],
      "Adaptive mock interviews for developers",
      "Тренировочные интервью с ИИ",
      "Dasturchilar uchun AI bilan sinov suhbati",
      "The service parses a job posting and assesses relevant skills before an AI interview. I worked on the asynchronous API, LLM integration and request limits.",
      "Сервис разбирает вакансию и оценивает навыки перед интервью с ИИ. Я работал над асинхронным API, интеграцией языковой модели и ограничением частоты запросов.",
      "Tizim vakansiyani tahlil qilib, AI suhbatidan oldin ko‘nikmalarni baholaydi. Men asinxron API, til modelini ulash va so‘rovlar sonini cheklash ustida ishladim.",
   ],
   mahalla_platform: [
      "Mahalla",
      ["Backend", "Fullstack"],
      "Neighborhood development and spatial data",
      "Развитие махаллей и геоданные",
      "Mahallalar rivoji va hududiy ma’lumotlar",
      "District teams compare neighborhood indicators. PostGIS stores spatial data and FastAPI applies role-based permissions before the React dashboard displays results.",
      "Районные команды сравнивают показатели махаллей. PostGIS хранит геоданные, а FastAPI проверяет права доступа перед выводом данных в React.",
      "Tuman jamoalari mahallalar ko‘rsatkichlarini solishtiradi. PostGIS hududiy ma’lumotlarni saqlaydi, FastAPI esa React paneliga uzatishdan oldin foydalanuvchi huquqlarini tekshiradi.",
   ],
   yoshlar_agentligi: [
      "Yoshlar Agentligi",
      ["Backend", "Fullstack"],
      "District monitoring for youth services",
      "Мониторинг работы с молодёжью",
      "Yoshlar bilan ishlash bo‘yicha hududiy monitoring",
      "The map shows youth support categories by district. I worked on a FastAPI service with request identifiers, structured logs and scheduled database backups.",
      "Карта показывает категории поддержки молодёжи по районам. Я работал над сервисом FastAPI с идентификаторами запросов, структурированными логами и резервным копированием по расписанию.",
      "Xarita tumanlar bo‘yicha yoshlarni qo‘llab-quvvatlash toifalarini ko‘rsatadi. FastAPI xizmatida so‘rov identifikatorlari, tartibli jurnallar va rejali zaxira nusxalari ustida ishladim.",
   ],
   gennis: [
      "Gennis",
      ["Backend", "Fullstack"],
      "Operations for education centers",
      "Управление учебными центрами",
      "O‘quv markazlarini boshqarish",
      "Branch coordinators manage enrollment, schedules and teacher workloads. A modular Flask backend links attendance and payments to each student group.",
      "Координаторы ведут набор, расписание и нагрузку преподавателей. Модули Flask связывают посещаемость и оплату с учебными группами.",
      "Filiallar qabul, jadval va o‘qituvchilar yuklamasini boshqaradi. Flask modullari davomat va to‘lovlarni guruhlarga bog‘laydi.",
   ],
   turon: [
      "Turon",
      ["Backend", "Fullstack"],
      "School records, grades and payments",
      "Школьный журнал и платежи",
      "Maktab jurnali, baholar va to‘lovlar",
      "Teachers record attendance and grades alongside the school timetable. Django coordinates registration and billing, with Celery processing background jobs.",
      "Учителя отмечают посещаемость и оценки по расписанию. Django отвечает за регистрацию и оплату, Celery выполняет фоновые задачи.",
      "O‘qituvchilar dars jadvali bo‘yicha davomat va baholarni kiritadi. Django ro‘yxat va to‘lovlarni, Celery fon vazifalarini boshqaradi.",
   ],
   gennis_bot: [
      "Gennis Bot",
      ["Backend", "Telegram Bot"],
      "School updates for parents and students",
      "Школьные уведомления в Telegram",
      "Ota-onalar va o‘quvchilar uchun xabarlar",
      "Teachers, students and parents use separate Telegram views to check attendance, grades and payments. Aiogram handles interactions and Celery processes notifications.",
      "Учителя, ученики и родители получают отдельные меню для просмотра посещаемости, оценок и платежей. Aiogram обрабатывает команды, Celery отправляет уведомления.",
      "O‘qituvchilar, o‘quvchilar va ota-onalar alohida menyularda davomat, baholar va to‘lovlarni ko‘radi. Aiogram buyruqlarni, Celery xabarnomalarni boshqaradi.",
   ],
   ntt: [
      "NTT",
      ["Backend", "Fullstack"],
      "University admissions and testing",
      "Поступление в вузы и тестирование",
      "OTMga qabul va test sinovlari",
      "Applicants explore programs, submit applications and take tests. A Django API connects the applicant dashboard to the admissions team’s management panel.",
      "Абитуриенты выбирают программы, подают заявки и проходят тесты. API Django связывает личный кабинет с панелью приёмной комиссии.",
      "Abituriyentlar yo‘nalish tanlaydi, ariza beradi va test topshiradi. Django API abituriyent kabinetini qabul komissiyasi paneliga ulaydi.",
   ],
   medicine: [
      "Medicine",
      ["Backend", "Fullstack"],
      "Clinic operations · Unpublished",
      "Управление клиникой · Не опубликовано",
      "Klinika boshqaruvi · Nashr qilinmagan",
      "The clinic workflow links registration, doctor schedules and billing. The Django service keeps patient records and lab results available in one interface.",
      "Система объединяет регистрацию, график врачей и оплату. Сервис Django позволяет просматривать карты пациентов и результаты анализов в одном интерфейсе.",
      "Tizim ro‘yxatdan o‘tish, shifokor jadvali va to‘lovlarni bog‘laydi. Django xizmati bemor kartasi va tahlil natijalarini bir interfeysda ko‘rsatadi.",
   ],
   gennis_classroom: [
      "Gennis Classroom",
      ["Backend", "Fullstack"],
      "Video lessons and progress reports",
      "Видеоуроки и отчёты об успеваемости",
      "Videodarslar va o‘zlashtirish hisobotlari",
      "Students follow video lessons, practice exercises and take quizzes. A Flask API records progress so instructors can review results by subject.",
      "Ученики смотрят видеоуроки, выполняют задания и проходят тесты. API Flask сохраняет прогресс, чтобы учителя видели результаты по предметам.",
      "O‘quvchilar videodars ko‘radi, mashq bajaradi va test yechadi. Flask API natijalarni saqlaydi, o‘qituvchilar ularni fanlar bo‘yicha kuzatadi.",
   ],
   sirius_telecom: [
      "Sirius Telecom",
      ["Backend"],
      "Mobile API for an internet provider",
      "API приложения интернет-провайдера",
      "Internet provayderining mobil API xizmati",
      "I designed REST endpoints for authentication, plan activation, invoices and support requests. Django serves the mobile client and Redis supports background workers.",
      "Я спроектировал REST API для авторизации, подключения тарифов, счетов и обращений в поддержку. Django обслуживает приложение, Redis поддерживает фоновые процессы.",
      "Kirish, tarif ulash, hisoblar va yordam so‘rovlari uchun REST API loyihaladim. Django mobil ilovaga xizmat qiladi, Redis fon jarayonlarini qo‘llab-quvvatlaydi.",
   ],
   cutzilla_bot: [
      "CutZilla",
      ["Backend", "Telegram Bot"],
      "Barber bookings in Telegram",
      "Запись к барберу в Telegram",
      "Telegram orqali sartaroshga yozilish",
      "Clients choose an available time in Uzbek or Russian. The bot manages booking requests, synchronizes Google Calendar and notifies the barber and client.",
      "Клиент выбирает свободное время на русском или узбекском. Бот обрабатывает запись, синхронизирует Google Calendar и уведомляет барбера и клиента.",
      "Mijoz o‘zbek yoki rus tilida bo‘sh vaqtni tanlaydi. Bot buyurtmani boshqaradi, Google Calendar bilan sinxronlaydi va har ikki tomonga xabar yuboradi.",
   ],
};
export function projects(lang: Lang) {
   const i = languages.indexOf(lang);
   return (source as Project[]).map((p) => {
      const entry = entries[p.id];
      return {
         ...p,
         slug: p.id.replaceAll("_", "-"),
         name: entry[0],
         groups: entry[1],
         summary: entry[2 + i] as string,
         story: entry[5 + i] as string,
      };
   });
}
export type WorkItem = ReturnType<typeof projects>[number];
export const routes = [
   "",
   "projects",
   "about",
   "contact",
   ...projects("en").map((p) => "projects/" + p.slug),
];
export type Params = { params: Promise<{ path?: string[] }> };
export async function parse({ params }: Params) {
   const path = (await params).path || [];
   const lang = languages.find((l) => l === path[0]) || "en";
   const route = path.slice(lang === "en" ? 0 : 1).join("/");
   return { lang, route, t: tr(lang), items: projects(lang) };
}
