import Image from "next/image";
import style from "../styles/aboutSection.module.css";
import { ContentSection } from "./contentSection";

export default function AboutSection({ title, textSections, photos }) {
  return (
    <ContentSection title={title} textSections={textSections}>
      <div className={style.imagesContainer}>
        {photos.map((photo) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1333px) 15vw, (min-width: 700px) 200px, 100vw"
            className={style.image}
          />
        ))}
      </div>
    </ContentSection>
  );
}
