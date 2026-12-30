import type { IconDefinition } from "@fortawesome/fontawesome-common-types";

type SectionBoxData = Record<string, { title: string; about: string }>;
type NewsText = { all: boolean; paragraph?: number };

type NavRoute = {
  path: string;
  el: React.JSX.Element;
  name: string;
};

type HamburgerParams = {
  showMobileDrawer: boolean;
  setShowMobileDrawer: React.Dispatch<React.SetStateAction<boolean>>;
};

type NavParams = {
  breakpoint: number;
  showMobileDrawer: boolean;
  setShowMobileDrawer: React.Dispatch<React.SetStateAction<boolean>>;
};

type MobileDrawerParams = {
  breakpoint: number;
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
};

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
  HamburgerParams,
  NewsText,
  NavParams,
  MobileDrawerParams,
};
