import type { IconName } from "@/components/Icon";

/**
 * Anonymised cases for /work. Text lives in messages (namespace + keys below).
 * Both entries are examples from the mockups — replace with real projects.
 */
export type CaseRow = { icon: IconName; labelKey: string; textKey: string };

export type WorkCase = {
  slug: string;
  namespace: "Labels" | "Gifts";
  category: "labels" | "gifts";
  image: string;
  rows: CaseRow[];
};

export const WORK: WorkCase[] = [
  {
    slug: "packaging-for-a-small-brand",
    namespace: "Labels",
    category: "labels",
    image: "/images/temp/m-labels-case.jpg",
    rows: [
      { icon: "target", labelKey: "case.taskLabel", textKey: "case.task" },
      {
        icon: "layers",
        labelKey: "case.solutionLabel",
        textKey: "case.solution",
      },
      { icon: "flag", labelKey: "case.resultLabel", textKey: "case.result" },
    ],
  },
  {
    slug: "gift-set-for-partners",
    namespace: "Gifts",
    category: "gifts",
    image: "/images/temp/m-gifts-case.jpg",
    rows: [
      { icon: "target", labelKey: "case.taskLabel", textKey: "case.task" },
      {
        icon: "gift",
        labelKey: "case.contentsLabel",
        textKey: "case.contents",
      },
      {
        icon: "box",
        labelKey: "case.packagingLabel",
        textKey: "case.packaging",
      },
    ],
  },
];
