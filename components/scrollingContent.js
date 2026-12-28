import style from "../styles/scrollingContent.module.css";

export function ScrollingContent({ children }) {
  return <main className={style.scrollingContent}>{children}</main>;
}
