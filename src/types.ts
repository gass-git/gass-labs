import type { IconDefinition } from "@fortawesome/fontawesome-common-types";

export interface ProductCard {
  title: string;
  fragment: any;
  imgSrc: string;
  underDevelopment: boolean;
  repoLink: string;
  demoLink: string;
}

export interface News {
  title: string;
  date: string;
  faIcon: IconDefinition | null;
  content: Array<string>;
}

export interface SectionBox {
  title: string | undefined;
  about: string;
}
