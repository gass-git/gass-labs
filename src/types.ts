export interface MediaItem {
  title: string;
  imgSrc: string;
  content: Array<string>;
}

export interface Products extends MediaItem {
  link: string;
}

export interface News extends MediaItem {
  date: string;
}

export interface SectionBox {
  title: string | undefined;
  about: string;
}
