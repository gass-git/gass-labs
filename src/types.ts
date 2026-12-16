import type {
  IconDefinition,
  IconName,
} from "@fortawesome/fontawesome-common-types";

export interface MediaItem {
  title: string;
  imgSrc: string;
  content: string[];
}

export interface Product {
  title: string;
  fragment: any;
  imgSrc: string;
  underDevelopment: boolean;
  repoLink: string;
  demoLink: string;
}

export interface ProductCard extends Product {
  imageSide: string;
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
