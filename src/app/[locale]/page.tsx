import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("Placeholder");
  return (
    <main>
      <h1>{t("title")}</h1>
      <p>{t("text")}</p>
    </main>
  );
}
