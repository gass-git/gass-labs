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

export interface News extends MediaItem {
  date: string;
}

export interface SectionBox {
  title: string | undefined;
  about: string;
}
