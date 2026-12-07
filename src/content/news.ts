import sample from "../assets/news-img-sample.png";
import type { News } from "../types";

export default function getNews(): News[] {
  return [
    {
      title: "The Site Is Now Live!",
      date: "05 December 2026",
      imgSrc: sample,
      content: [
        `As you may notice, the site seems quite simple, and that's by design. We strive 
      to make things as simple as possible, but well crafted and authentic. This simplicity is 
      holistic, meaning that both the end user and the developers get to experience it, which 
      ultimately translates into a better experience for everyone.`,
        `The main purpose of the site is to keep followers informed about our latest news, as well 
      as provide a place where we can bring together and showcase all of our products, activities, 
      and social media.`,
        `We've been immersed in an endeavour for the last year, carefully building a mobile game like 
      no other. One thing is for sure: there's nothing quite like it on the market. The ideas were 
      born out of pure creativity and genuine struggle, rather than recycled concepts used to 
      manufacture yet another generic game.`,
        `Is it fun? We think so, but ultimately, that will be for you to judge.`,
        `Stay tuned!`,
      ],
    },
    {
      title: "This is news sampe #2",
      date: "04 December 2026",
      imgSrc: sample,
      content: [
        `As you may notice, the site seems quite simple, and that's by design. We strive 
      to make things as simple as possible, but well crafted and authentic.`,
        `The main purpose of the site is to keep followers informed about our latest news, as well 
      as provide a place where we can bring together and showcase all of our products, activities, 
      and social media.`,
        `We've been immersed in an endeavour for the last year, carefully building a mobile game like 
      no other. One thing is for sure: there's nothing quite like it on the market. The ideas were 
      born out of pure creativity and genuine struggle, rather than recycled concepts used to 
      manufacture yet another generic game.`,
        `Is it fun? We think so, but ultimately, that will be for you to judge.`,
        `Stay tuned!`,
      ],
    },
    {
      title: "This is news sampe #3",
      date: "03 December 2026",
      imgSrc: sample,
      content: [
        `As you may notice, the site seems quite simple, and that's by design. We strive 
      to make things as simple as possible, but well crafted and authentic. `,
        `The main purpose of the site is to keep followers informed about our latest news, as well 
      as provide a place where we can bring together and showcase all of our products, activities, 
      and social media.`,
        `We've been immersed in an endeavour for the last year, carefully building a mobile game like 
      no other. One thing is for sure: there's nothing quite like it on the market. The ideas were 
      born out of pure creativity and genuine struggle, rather than recycled concepts used to 
      manufacture yet another generic game.`,
      ],
    },
    {
      title: "This is news sampe #4",
      date: "02 December 2026",
      imgSrc: sample,
      content: [
        `As you may notice, the site seems quite simple, and that's by design. We strive 
      to make things as simple as possible, but well crafted and authentic.`,
        `The main purpose of the site is to keep followers informed about our latest news, as well 
      as provide a place where we can bring together and showcase all of our products, activities, 
      and social media.`,
      ],
    },
    {
      title: "This is news sampe #5",
      date: "01 December 2026",
      imgSrc: sample,
      content: [
        `As you may notice, the site seems quite simple, and that's by design. We strive 
      to make things as simple as possible, but well crafted and authentic.`,
        `The main purpose of the site is to keep followers informed about our latest news, as well 
      as provide a place where we can bring together and showcase all of our products, activities, 
      and social media.`,
        `We've been immersed in an endeavour for the last year, carefully building a mobile game like 
      no other. One thing is for sure: there's nothing quite like it on the market. The ideas were 
      born out of pure creativity and genuine struggle, rather than recycled concepts used to 
      manufacture yet another generic game.`,
        `Is it fun? We think so, but ultimately, that will be for you to judge.`,
        `Stay tuned!`,
      ],
    },
  ];
}
