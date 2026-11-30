# Настройка аккаунтов: формы, почта, файлы, CRM

Всё делается в веб-интерфейсах. Пароли и ключи **не присылайте в чат** и не кладите в репозиторий: они вводятся только в настройках Cloudflare / GitHub / Supabase.

Пока что-то не настроено, сайт работает: форма пропускает ненастроенный канал (например, CRM) и отправляет заявку туда, куда может. Если не настроено ничего, посетитель видит просьбу написать на info@nurval.ee.

## 1. Cloudflare

1. **Account ID** — dash.cloudflare.com → справа на главной странице аккаунта.
2. **API-токен для деплоя** — My Profile → API Tokens → Create Token → шаблон *Edit Cloudflare Workers*. Добавить права *Account → Workers R2 Storage → Edit*.
3. В GitHub (репозиторий → Settings → Secrets and variables → Actions → Secrets): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
4. **R2** (хранилище файлов из заявок) — R2 → включить (бесплатно до 10 ГБ; Cloudflare попросит карту) → Create bucket → имя `nurval-uploads`, регион Europe.
5. **Turnstile** (защита форм от спама) — Turnstile → Add widget:
   - имя: `nurval.ee`; домены: `nurval.ee`, `www.nurval.ee`, `nurval-site.<ваш-поддомен>.workers.dev`; режим *Managed*.
   - **Site Key** → GitHub → Variables: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (публичный, встраивается в страницу).
   - **Secret Key** → секрет воркера `TURNSTILE_SECRET` (см. п. 4).

## 2. Почта — Spacemail (уведомления о заявках)

Письмо о новой заявке уходит **с info@nurval.ee на info@nurval.ee** через SMTP Spacemail. DNS и MX не меняются.

1. В Spacemail найти настройки SMTP для ящика info@nurval.ee: сервер, порт (обычно 465 SSL).
2. Если в Spacemail есть «пароль приложения» — лучше создать отдельный для сайта.
3. В `wrangler.jsonc` (это не секрет) указать `SMTP_HOST` и `SMTP_PORT` — или сообщите мне сервер и порт, я внесу.
4. Секреты воркера — `SMTP_USER` (info@nurval.ee) и `SMTP_PASS` (см. п. 4).

Получатель уведомлений — `NOTIFY_TO` в `wrangler.jsonc` (сейчас info@nurval.ee).

## 3. CRM — Atomic CRM на Supabase

1. **Supabase** — supabase.com → New project → регион **Central EU (Frankfurt)** → план Free. Сохраните пароль базы в менеджере паролей.
2. **Репозиторий CRM** — сделайте форк https://github.com/marmelab/atomic-crm в организацию `the-nurval` (например, `the-nurval/nurval-crm`) и подключите его к сессии Claude — дальше разверну и настрою я по документации Atomic CRM (`doc/src/content/docs/developers/deploy.mdx`): база и функции в Supabase, интерфейс — на Cloudflare (бесплатно).
3. **Этапы воронки** (CRM → Settings → Deals) — значения, которые ждёт сайт:

   | value | Название |
   |---|---|
   | `request` | Заявка |
   | `quote` | Расчёт |
   | `approval` | Согласование |
   | `sample` | Образец |
   | `prepayment` | Предоплата |
   | `production` | Производство |
   | `delivery` | Доставка |
   | `won` | Закрыто — успех |
   | `lost` | Закрыто — отказ |

   Сайт создаёт сделку на этапе `request` с категорией `request` или `samples`.
4. Для сайта нужны: **Project URL** и ключ **service_role** (Supabase → Project Settings → API). Ключ service_role даёт полный доступ к базе — только в секреты воркера, никогда в код и не в CRM-интерфейс.
5. `CRM_URL` в `wrangler.jsonc` — адрес интерфейса CRM (для ссылки на сделку в письме).

## 4. Секреты воркера

После первого деплоя (или в Cloudflare → Workers & Pages → `nurval-site` → Settings → Variables and Secrets → *Secret*):

| Имя | Что |
|---|---|
| `SMTP_USER` | info@nurval.ee |
| `SMTP_PASS` | пароль ящика / пароль приложения Spacemail |
| `TURNSTILE_SECRET` | Secret Key из Turnstile |
| `SUPABASE_URL` | Project URL из Supabase |
| `SUPABASE_SERVICE_KEY` | ключ service_role из Supabase |

Из терминала то же самое: `npx wrangler secret put SMTP_PASS` (значение вводится скрыто).

## Проверка после настройки

1. Отправить тестовую заявку на `/en/contact` с небольшим файлом.
2. Письмо пришло на info@nurval.ee, в нём есть ссылки на файл и на сделку.
3. В CRM появились компания, контакт и сделка на этапе «Заявка».
4. Отправить заявку на образцы на `/en/samples`.

## 5. Аналитика и поиск (после запуска)

- **Cloudflare Web Analytics** — без cookies, баннер согласия не нужен. Cloudflare → Analytics & Logs → Web Analytics → Add a site → `nurval.ee` → включить автоматическую установку (сайт проксируется через Cloudflare, код в сайт добавлять не нужно).
- **Google Search Console** и **Bing Webmaster Tools** — добавить домен `nurval.ee` (проверка через DNS-запись TXT — это отдельная запись, существующие TXT Spacemail не трогаем), отправить `https://nurval.ee/sitemap.xml`.
