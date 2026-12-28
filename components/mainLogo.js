import Image from "next/image";
import MiniAbout from "./miniAbout";
import style from "../styles/mainLogo.module.css";

export default function MainLogo() {
  return (
    <div className={style.logoAboutContainer}>
      <Image
        src="/img/treasure.svg"
        alt=""
        width={854}
        height={726}
        priority
        unoptimized
        className={style.mainLogo}
      />
      <h1 className={style.myName}>Jonathan Bezeau</h1>
      <MiniAbout />
    </div>
  );
}
