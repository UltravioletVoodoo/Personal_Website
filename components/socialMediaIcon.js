import Image from "next/image";
import style from "../styles/socialMediaIcon.module.css";

export function SocialMediaIcon({ alt, href, imgPath }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${alt} (opens in a new tab)`}
    >
      <Image
        src={imgPath}
        alt=""
        width={32}
        height={32}
        unoptimized
        className={style.icon}
      />
    </a>
  );
}
