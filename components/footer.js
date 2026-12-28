import { NavbarLink } from "./navbarLink";
import { SocialMediaIcon } from "./socialMediaIcon";
import style from "../styles/footer.module.css";

export default function Footer() {
  return (
    <footer className={style.footer}>
      <div className={style.socialMediaContainer}>
        <SocialMediaIcon
          alt="GitHub"
          href="https://github.com/UltravioletVoodoo"
          imgPath="/img/github-logo.svg"
        />
        <SocialMediaIcon
          alt="LinkedIn"
          href="https://www.linkedin.com/in/jonathan-bezeau-b04537194"
          imgPath="/img/linkedin-logo.svg"
        />
        <SocialMediaIcon
          alt="Facebook"
          href="https://www.facebook.com/jonathan.bezeau.7"
          imgPath="/img/facebook-logo.svg"
        />
      </div>
      <NavbarLink text="Resume" href="/resume.pdf" newTab />
    </footer>
  );
}
