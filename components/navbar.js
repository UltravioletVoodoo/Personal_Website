import MiniLogo from "./miniLogo";
import { NavbarLink } from "./navbarLink";
import style from "../styles/navbar.module.css";

export default function Navbar() {
  return (
    <nav className={style.navbar} aria-label="Primary">
      <div className={style.navbarContents}>
        <NavbarLink text="About" href="/about" rightAlign />
        <MiniLogo />
        <NavbarLink text="Projects" href="/projects" />
      </div>
    </nav>
  );
}
