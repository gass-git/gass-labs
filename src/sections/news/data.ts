import { faSpaceAwesome } from "@fortawesome/free-brands-svg-icons";
import type { News } from "../../types";

export default function getNews(): News[] {
  return [
    {
      title: "The site is now live!",
      date: "05 dec 2026",
      faIcon: faSpaceAwesome,
      content: [
        `As you can notice, the site seems quite minimal and some might think building it was 
        a walk in the park. Even though AI can support and boost development, the creative process is still 
      painful and requires time to mature. This site took more than a hundred hours to craft. `,
        `In an overcomplicated world we aim for simple design, but well crafted and authentic. 
      This approach is holistic (UI and code), meaning that both the end user and the developers get to experience
       it, which ultimately translates into a better experience for everyone.`,
        `The main purpose of the site is to keep followers informed about our latest news, as well 
      as provide a place where we can bring together and showcase all of our products, activities, 
      and social media.`,
        `We've been immersed in an endeavour for the last year, carefully building a mobile game like 
      no other. One thing is for sure: there's nothing quite like it on the market. The ideas were 
      born out of pure creativity and genuine struggle, rather than recycled concepts used to 
      manufacture yet another generic game.`,
        `Is it fun? We think so, but ultimately, that will be for you to judge. Stay tuned!`,
      ],
    },
    {
      title: "More news coming soon",
      date: "",
      faIcon: null,
      content: ["EMPTY"],
    },
    {
      title: "More news coming soon",
      date: "",
      faIcon: null,
      content: ["EMPTY"],
    },
  ];
}
