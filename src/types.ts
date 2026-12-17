import type { IconDefinition } from "@fortawesome/fontawesome-common-types";

type SectionBoxData = Record<string, { name: string; about: string }>;

interface ProductCard {
  title: string;
  fragment: string;
  imgSrc: string;
  underDevelopment: boolean;
  repoLink: string;
  demoLink: string;
}

interface News {
  title: string;
  date: string;
  faIcon: IconDefinition | null;
  content: Array<string>;
}

interface SectionBox {
  title: string;
  about: string;
}

export type { ProductCard, SectionBoxData, SectionBox, News };
