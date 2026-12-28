import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import style from "../styles/miniLogo.module.css";

// Keep in sync with the spin animation duration in miniLogo.module.css.
const spinDurationMs = 700;

export default function MiniLogo() {
  const router = useRouter();
  const [clicked, setClicked] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  function animateAndNavigate(event) {
    const isModifiedClick =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey;

    if (isModifiedClick) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    event.preventDefault();

    if (clicked) {
      return;
    }

    const shouldNavigate = router.pathname !== "/";
    setClicked(true);

    timeoutRef.current = setTimeout(() => {
      setClicked(false);
      if (shouldNavigate) {
        router.push("/");
      }
    }, spinDurationMs);
  }

  return (
    <Link
      href="/"
      className={style.logoLink}
      aria-label="Jonathan Bezeau home"
      onClick={animateAndNavigate}
    >
      <Image
        src="/img/logo.svg"
        alt=""
        width={42}
        height={47}
        loading="eager"
        unoptimized
        className={`${style.miniLogo} ${clicked ? style.spinAnimation : ""}`}
      />
    </Link>
  );
}
