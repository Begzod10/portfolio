import type { Lang } from "./portfolio";
const roles: Record<string, [string, string]> = {
   "Full-stack (backend lead)": ["Fullstack, руководитель бэкенда", "Fullstack, backend rahbari"],
   "Mobile developer": ["Мобильный разработчик", "Mobil dasturchi"],
   "Project Manager / Tech Lead": ["Руководитель проекта и техлид", "Loyiha va texnik rahbar"],
   "Main developer": ["Основной разработчик", "Asosiy dasturchi"],
   "Solo full-stack developer": ["Единственный fullstack-разработчик", "Yakka fullstack dasturchi"],
   "Backend developer (team)": ["Бэкенд-разработчик в команде", "Jamoada backend dasturchi"],
   "Backend / API Engineer": ["Инженер бэкенда и API", "Backend va API muhandisi"],
   "Backend / Bot Developer": ["Разработчик бэкенда и ботов", "Backend va bot dasturchi"],
};
export function roleLabel(lang: Lang, role = "") {
   return lang === "en" ? role : (roles[role]?.[lang === "ru" ? 0 : 1] ?? role);
}
const notes: Record<string, [string, string]> = {
   andoza_ai: [
      "Студия на React Three Fiber позволяет менять отделку и расставлять мебель из каталога. Асинхронный SQLAlchemy работает с PostgreSQL, фоновые задачи выполняются через Celery и Redis. Для входа предусмотрены одноразовый код по телефону и пароль.",
      "React Three Fiber studiyasida pardoz materiallari va katalogdagi mebellarni tanlash mumkin. Asinxron SQLAlchemy PostgreSQL bilan ishlaydi, Celery va Redis fon vazifalarini bajaradi. Telefon orqali bir martalik kod va parol bilan kirish qo‘llanadi.",
   ],
   andoza_ai_mobile: [
      "Состояние интерфейса хранится в Riverpod, сетевые запросы выполняются через Dio. Приложение локализовано на трёх языках и выпущено в Google Play и TestFlight.",
      "Interfeys holati Riverpod orqali boshqariladi, so‘rovlar Dio orqali yuboriladi. Ilova uch tilda tayyorlanib, Google Play va TestFlight’ga chiqarilgan.",
   ],
   management_v2: [
      "Две цепочки миграций Alembic и модели чтения позволяют работать с прежними базами. Доступ к бухгалтерии, управлению сотрудниками и отчётам защищён через JWT.",
      "Ikki Alembic migratsiya zanjiri va o‘qish modellari eski bazalar bilan ishlaydi. Buxgalteriya, xodimlar boshqaruvi va hisobotlarga kirish JWT bilan himoyalangan.",
   ],
   gennis_turon_v2: [
      "В каждом монорепозитории pnpm и Turborepo объединяют клиент, сервер и пакет общих типов. Я распределял задачи, проверял код и сделал около 260 коммитов в Turon V2 и 337 в Gennis V2.",
      "Har bir monorepoda pnpm va Turborepo mijoz ilovasi, server va umumiy turlar paketini birlashtiradi. Vazifalarni taqsimladim, kodni tekshirdim, Turon V2 uchun taxminan 260 ta va Gennis V2 uchun 337 ta commit qo‘shdim.",
   ],
   programming_platform: [
      "Платформа включает интерактивные задания на React, Telegram-бота и планировщик APScheduler. В проекте 203 файла тестов, сборка автоматизирована в GitHub Actions.",
      "Platformada React asosidagi interaktiv mashqlar, Telegram bot va APScheduler bor. Loyihada 203 ta test fayli mavjud, yig‘ish jarayoni GitHub Actions orqali avtomatlashtirilgan.",
   ],
   life_tracker: [
      "Разработал все компоненты самостоятельно. В проекте 35 миграций Alembic, развёртывание выполняется через GitHub Actions.",
      "Barcha qismlarni mustaqil yozdim. Loyiha 35 ta Alembic migratsiyasidan foydalanadi va GitHub Actions orqali serverga chiqariladi.",
   ],
   interview_prep: [
      "Для сервиса подготовлены 38 миграций Alembic, проверки ограничений запросов и автоматический выпуск контейнеров Docker. Мой вклад в командный проект составил около 38 коммитов.",
      "Xizmat uchun 38 ta Alembic migratsiyasi, so‘rov cheklovlari sinovlari va Docker orqali avtomatik chiqarish jarayoni tayyorlangan. Jamoaviy loyihaga taxminan 38 ta commit qo‘shdim.",
   ],
   mahalla_platform: [
      "GeoAlchemy связывает модели Python с PostGIS. Сервис развёрнут в Docker за NGINX. Мой вклад в проект составил около 40 коммитов.",
      "GeoAlchemy Python modellarini PostGIS bilan bog‘laydi. Xizmat NGINX ortida Docker orqali ishga tushirilgan. Loyihaga taxminan 40 ta commit qo‘shdim.",
   ],
   yoshlar_agentligi: [
      "Бэкенд содержит 47 миграций Alembic. Клиент использует Next.js App Router, а резервное копирование запускается через GitHub Actions. Мой вклад составил около 107 коммитов.",
      "Backendda 47 ta Alembic migratsiyasi bor. Interfeys Next.js App Router bilan ishlaydi, zaxira nusxalarini GitHub Actions yaratadi. Taxminan 107 ta commit qo‘shdim.",
   ],
   gennis: [
      "После оптимизации запросов PostgreSQL и API Flask время ответа сократилось примерно на 40%. Обновления развёртываются автоматически через Docker и NGINX.",
      "PostgreSQL so‘rovlari va Flask API optimallashtirilgach, javob vaqti taxminan 40% qisqardi. Yangilanishlar Docker va NGINX yordamida avtomatik chiqariladi.",
   ],
   turon: [
      "Для руководства, учителей и родителей созданы отдельные панели с разными правами. Данные хранятся в PostgreSQL, сборка и доставка обновлений автоматизированы.",
      "Rahbariyat, o‘qituvchilar va ota-onalar uchun turli huquqlarga ega alohida panellar yaratildi. Ma’lumotlar PostgreSQL’da saqlanadi, yangilanishlar avtomatik chiqariladi.",
   ],
   gennis_bot: [
      "Бот получает актуальные данные из PostgreSQL. Развёртывание автоматизировано через CI/CD, Docker и NGINX.",
      "Bot joriy ma’lumotlarni PostgreSQL’dan oladi. CI/CD, Docker va NGINX orqali ishga tushirish avtomatlashtirilgan.",
   ],
   ntt: [
      "Доступ абитуриентов и администраторов разделён по ролям. Данные синхронизируются в реальном времени, выпуск обновлений автоматизирован.",
      "Abituriyent va administrator huquqlari rollar bo‘yicha ajratilgan. Ma’lumotlar real vaqtda sinxronlanadi, yangilanishlar avtomatik chiqariladi.",
   ],
   medicine: [
      "Права администраторов, врачей и лаборантов разделены. Приложение упаковано в контейнеры Docker для развёртывания за NGINX.",
      "Administratorlar, shifokorlar va laborantlar huquqlari ajratilgan. Ilova NGINX ortida ishlashi uchun Docker konteynerlariga joylangan.",
   ],
   gennis_classroom: [
      "Система хранит баллы и обратную связь преподавателя вместе с прогрессом ученика. Обновления доставляются через CI/CD.",
      "Tizim o‘quvchining natijalari, ballari va o‘qituvchi fikrlarini birga saqlaydi. Yangilanishlar CI/CD orqali chiqariladi.",
   ],
   sirius_telecom: [
      "Проверка вебхуков и идемпотентность заказов защищают от повторной обработки оплаты. Метрики, оповещения и структурированные журналы помогают контролировать релизы.",
      "Webhook tekshiruvi va takroriy so‘rovlarni nazorat qilish to‘lovni ikki marta qayta ishlashdan saqlaydi. Metrikalar, ogohlantirishlar va jurnallar relizlarni kuzatishga yordam beradi.",
   ],
   cutzilla_bot: [
      "Сервис сверяет свободные интервалы и автоматически подтверждает запись. В панелях администратора и барбера доступны клиенты, услуги и расписание.",
      "Xizmat bo‘sh vaqtlarni tekshiradi va bandlovni avtomatik tasdiqlaydi. Administrator va sartarosh panellarida mijozlar, xizmatlar va jadval boshqariladi.",
   ],
};
export function notesFor(id: string, lang: "ru" | "uz") {
   return notes[id][lang === "ru" ? 0 : 1];
}
