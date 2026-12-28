import { MyButton } from "./myButton";
import style from "../styles/miniAbout.module.css";

const headerText = "Software Engineer / Cosplay Enthusiast / Video Game Nerd";

const bodyText =
  "Hey there! I'm Jon and this is my personal website. Take a look at my personal projects, or learn more about me and my personal interests in the about page.";

export default function MiniAbout() {
  return (
    <div className={style.miniAbout}>
      <p className={style.tagline}>{headerText}</p>
      <p>{bodyText}</p>
      <MyButton href="/about" text="About Me" />
    </div>
  );
}
