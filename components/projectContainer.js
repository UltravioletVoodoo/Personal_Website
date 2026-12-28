import { Project } from "./project";
import style from "../styles/projectContainer.module.css";
import { ContentSection } from "./contentSection";

export function ProjectContainer({ title, textSections, projects }) {
  return (
    <ContentSection title={title} textSections={textSections}>
      <div className={style.projects}>
        {projects.map((project) => (
          <Project
            key={project.name}
            name={project.name}
            desc={project.description}
            btnLink={project.href}
            imgSrc={project.src}
            imgWidth={project.width}
            imgHeight={project.height}
          />
        ))}
      </div>
    </ContentSection>
  );
}
