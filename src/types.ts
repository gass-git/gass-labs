export interface MediaItem {
  title: string;
  imgSrc: string;
  content: string;
}

export interface Products extends MediaItem {
  repoLink: string;
  demoLink: string;
}

export interface News extends MediaItem {
  date: string;
}

export interface SectionBox {
  title: string | undefined;
  about: string;
}
