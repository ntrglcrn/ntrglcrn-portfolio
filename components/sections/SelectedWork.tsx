import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { RevealMedia } from "@/components/ui/RevealMedia";
import { RevealText } from "@/components/ui/RevealText";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function SelectedWork() {
  return (
    <Section id="work" className="work" aria-labelledby="work-title">
      <Container>
        <div className="section-grid work__heading">
          <SectionLabel>{home.work.label}</SectionLabel>
          <RevealText>
            <h2 id="work-title">{home.work.title}</h2>
          </RevealText>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project" key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                aria-label={`Открыть кейс: ${project.title}`}
              >
                <RevealMedia className="project__media">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={1600}
                    height={1067}
                    sizes="(max-width: 768px) 100vw, 92vw"
                  />
                </RevealMedia>
              </Link>
              <RevealText className="project__body">
                <p className="project__number">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3>{project.title}</h3>
                  <p className="project__category">
                    {project.category} · {project.year}
                  </p>
                  <p className="project__description">{project.description}</p>
                </div>
                <a className="project__cta" href={`/work/${project.slug}`}>
                  {home.work.projectCta}
                  <span aria-hidden="true">↗</span>
                </a>
              </RevealText>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
