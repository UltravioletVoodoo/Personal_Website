import Link from "next/link";
import style from "../styles/myButton.module.css";

export function MyButton({ text, href, external = false, onClick }) {
  if (href && external) {
    return (
      <a className={style.myButton} href={href} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    );
  }

  if (href) {
    return (
      <Link className={style.myButton} href={href}>
        {text}
      </Link>
    );
  }

  return (
    <button type="button" className={style.myButton} onClick={onClick}>
      {text}
    </button>
  );
}
