import Link from "next/link";
import style from "../styles/navbarLink.module.css";

export function NavbarLink({ text, href, newTab = false, rightAlign = false }) {
  const className = `${style.link}${rightAlign ? ` ${style.right}` : ""}`;

  if (newTab) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {text}
    </Link>
  );
}
