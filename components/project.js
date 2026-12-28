import Image from "next/image";
import style from "../styles/project.module.css";
import { MyButton } from "./myButton";

export function Project({ btnLink, name, desc, imgSrc, imgWidth, imgHeight }) {
  return (
    <article className={style.project}>
      <a
        className={style.imageLink}
        href={btnLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} (opens in a new tab)`}
      >
        <Image
          src={imgSrc}
          alt=""
          width={imgWidth}
          height={imgHeight}
          sizes="300px"
          className={style.cardImage}
        />
      </a>
      <div className={style.content}>
        <h3 className={style.title}>{name}</h3>
        <p>{desc}</p>
        <div className={style.projectButtonContainer}>
          <MyButton href={btnLink} external text="Visit Site" />
        </div>
      </div>
    </article>
  );
}
