import AboutSection from "./aboutSection";
import style from "../styles/aboutContent.module.css";

const aboutIntroTextSections = [
  "My name is Jonathan Bezeau. I am a software engineer with a passion for web development. Its ability to create tools and entertainment that are easily accessible for anyone on any device anywhere in the world intrigues me.",
  "This website was designed to be a portfolio, to show off my passion for coding, displaying to the world who I am, and what I can do.",
];

const aboutHobbiesTextSections = [
  "I have always been fascinated by fantasy worlds. As a child, I read books about warriors, dragons, wizards, and goblins. This fascination developed into two core hobbies in my adult life: Dungeons & Dragons and cosplay.",
  "In my off time, I can be found writing my latest Dungeons & Dragons campaign, or hard at work at my workbench gluing and sewing the newest addition to my rapidly growing cosplay collection.",
];

const mePhotos = [
  {
    src: "/img/me-1.webp",
    width: 800,
    height: 1200,
    alt: "Jonathan standing with his arms crossed in front of a pink backdrop",
  },
  {
    src: "/img/me-2.webp",
    width: 900,
    height: 1200,
    alt: "Jonathan holding a large potato in a grocery store",
  },
  {
    src: "/img/me-3.webp",
    width: 800,
    height: 1200,
    alt: "Jonathan outdoors in a patterned shirt",
  },
  {
    src: "/img/me-4.webp",
    width: 900,
    height: 1200,
    alt: "Jonathan sitting at a diner table with a cup of coffee",
  },
  {
    src: "/img/me-5.webp",
    width: 900,
    height: 1200,
    alt: "Jonathan wearing skull face paint at an outdoor event",
  },
  {
    src: "/img/me-6.webp",
    width: 800,
    height: 1200,
    alt: "Jonathan and a friend sharing an umbrella in the rain",
  },
  {
    src: "/img/me-7.webp",
    width: 1200,
    height: 800,
    alt: "Jonathan standing with a friend in suits outdoors",
  },
];

const hobbyPhotos = [
  {
    src: "/img/cosplay-1.webp",
    width: 640,
    height: 960,
    alt: "Cosplay of a masked character in a black coat",
  },
  {
    src: "/img/cosplay-2.webp",
    width: 900,
    height: 1200,
    alt: "Cosplay of a masked character in a striped prisoner outfit",
  },
  {
    src: "/img/cosplay-3.webp",
    width: 900,
    height: 1200,
    alt: "Cosplay of a skeleton-faced character in a black leather jacket",
  },
  {
    src: "/img/cosplay-4.webp",
    width: 640,
    height: 960,
    alt: "Cosplay of a masked character standing beside a TARDIS police box",
  },
  {
    src: "/img/cosplay-5.webp",
    width: 640,
    height: 960,
    alt: "Cosplay detail of a tree covered in directional signs in a forest",
  },
  {
    src: "/img/cosplay-6.webp",
    width: 1200,
    height: 800,
    alt: "Two people in theatrical costumes and face paint sitting together",
  },
];

export default function AboutContent() {
  return (
    <div className={style.aboutContent}>
      <AboutSection
        title="About Me"
        textSections={aboutIntroTextSections}
        photos={mePhotos}
      />

      <AboutSection
        title="My Hobbies"
        textSections={aboutHobbiesTextSections}
        photos={hobbyPhotos}
      />
    </div>
  );
}
