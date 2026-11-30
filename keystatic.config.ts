import { collection, config, fields } from "@keystatic/core";

/*
 * Content managed in Keystatic: work cases and FAQ.
 * Admin UI: /keystatic (labels in Russian for the owner).
 * Storage: local files in the repo. Editing on the live site needs GitHub mode
 * (KEYSTATIC_STORAGE=github + a Keystatic GitHub App) — set up after the first deploy.
 */

const i18nText = (label: string, multiline = false) =>
  fields.object(
    {
      en: fields.text({
        label: "EN",
        multiline,
        validation: { isRequired: true },
      }),
      et: fields.text({ label: "ET", multiline }),
      ru: fields.text({ label: "RU", multiline }),
    },
    { label, layout: [4, 4, 4] },
  );

const ICONS = [
  "target",
  "layers",
  "flag",
  "gift",
  "box",
  "cube",
  "bulb",
  "people",
  "sparkle",
  "construct",
  "cubes",
  "factory",
  "sticker",
  "bottle",
  "bag",
  "tray",
  "tee",
  "hoodie",
  "tote",
  "vest",
  "card",
  "leaflet",
  "book",
  "envelope",
  "calendar",
  "leaf",
  "cutout",
  "squeegee",
  "needle",
  "drop",
] as const;

const storage =
  process.env.KEYSTATIC_STORAGE === "github"
    ? ({ kind: "github", repo: "the-nurval/nurval-site" } as const)
    : ({ kind: "local" } as const);

export default config({
  storage,
  ui: { brand: { name: "Nurval" } },
  collections: {
    work: collection({
      label: "Кейсы (Work)",
      slugField: "slug",
      path: "content/work/*",
      format: "yaml",
      columns: ["slug", "category"],
      schema: {
        slug: fields.slug({
          name: { label: "Название в списке" },
          slug: { label: "Адрес страницы (латиницей, через дефис)" },
        }),
        category: fields.select({
          label: "Направление",
          options: [
            { label: "Полиграфия", value: "printing" },
            { label: "Этикетки и упаковка", value: "labels" },
            { label: "Печать на текстиле", value: "textile" },
            { label: "Корпоративные подарки", value: "gifts" },
          ],
          defaultValue: "labels",
        }),
        order: fields.integer({
          label: "Порядок (меньше — выше)",
          defaultValue: 10,
        }),
        example: fields.checkbox({
          label: "Пример из макетов (заменить реальным)",
          defaultValue: false,
        }),
        showOnDirectionPage: fields.checkbox({
          label: "Показывать на странице направления",
          defaultValue: false,
        }),
        title: i18nText("Название"),
        image: fields.image({
          label: "Фото",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: true },
        }),
        imageAlt: i18nText("Описание фото (alt)"),
        rows: fields.array(
          fields.object({
            icon: fields.select({
              label: "Иконка",
              options: ICONS.map((i) => ({ label: i, value: i })),
              defaultValue: "target",
            }),
            label: i18nText("Подпись (Задача / Решение / Результат…)"),
            text: i18nText("Текст", true),
          }),
          {
            label: "Строки кейса",
            itemLabel: (p) => p.fields.label.fields.en.value || "Строка",
          },
        ),
      },
    }),
    faq: collection({
      label: "Вопросы FAQ",
      slugField: "id",
      path: "content/faq/*",
      format: "yaml",
      columns: ["id", "page"],
      schema: {
        id: fields.slug({ name: { label: "Короткое имя (латиницей)" } }),
        page: fields.select({
          label: "Страница",
          options: [
            { label: "Корпоративные подарки", value: "gifts" },
            { label: "Услуги", value: "services" },
          ],
          defaultValue: "gifts",
        }),
        order: fields.integer({
          label: "Порядок (меньше — выше)",
          defaultValue: 10,
        }),
        question: i18nText("Вопрос"),
        answer: i18nText("Ответ", true),
      },
    }),
  },
});
