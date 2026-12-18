import type { IconDefinition } from "@fortawesome/fontawesome-common-types";

type SectionBoxData = Record<string, { title: string; about: string }>;
type NewsText = { all: boolean; paragraph?: number };

type NavRoute = {
  path: string;
  el: React.JSX.Element;
  name: string;
};

type ShowBelowWidth = { showBelowWidth: number };
type ShowAboveWidth = { showAboveWidth: number };

interface Product {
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

export type {
  Product,
  SectionBoxData,
  SectionBox,
  News,
  NavRoute,
  ShowAboveWidth,
  ShowBelowWidth,
  NewsText,
};
