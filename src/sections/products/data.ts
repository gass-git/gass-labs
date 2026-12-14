import levelUpUi from "../../assets/level-up-ui.png";
import remark from "../../assets/remark.png";
import blazedPastUs from "../../assets/blazed-past-us.png";
import type { Product } from "../../types";

export default function getProducts(): Product[] {
  return [
    {
      title: "Remark Plugin",
      imgSrc: remark,
      fragment: `
        Flexible Remark plugin that inlines and optimizes SVGs with
        SVGO, featuring customizable path resolution and wrappers.`,
      underDevelopment: false,
      repoLink: "https://github.com/gass-git/remark-inline-svg-flex",
      demoLink: "",
    },
    {
      title: "Blazed Past Us",
      imgSrc: blazedPastUs,
      fragment: `
        Developer centric static blog kit. Write in Markdown from your IDE,
        share code and SVGs effortlessly, and ship server-rendered HTML for
        blazing⚡load times.`,
      underDevelopment: true,
      repoLink: "https://github.com/gass-git/blazed-past-us",
      demoLink: "https://gass-git.github.io/blazed-past-us/",
    },
    {
      title: "Level Up UI - React SPA",
      imgSrc: levelUpUi,
      fragment: `React single page application, inspired by RPG Maker design.`,
      underDevelopment: false,
      repoLink: "https://github.com/gass-git/level-up-ui",
      demoLink: "https://gass-git.github.io/level-up-ui/",
    },
  ];
}
