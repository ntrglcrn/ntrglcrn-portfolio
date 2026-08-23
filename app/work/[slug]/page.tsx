import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { CaseBlocks, NextProject } from "@/components/case/CaseBlocks";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);
  return project
    ? { title: project.title, description: project.description }
    : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);
  if (!project) notFound();

  return (
    <main id="main-content" className="case">
      <Container className="case-hero">
        <p className="case-kicker">Кейс · {project.year}</p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.description}</p>
        {(project.role || project.company || project.scope) && (
          <dl className="case-meta">
            {project.role && (
              <div>
                <dt>Роль</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            {project.company && (
              <div>
                <dt>Компания / продукт</dt>
                <dd>{project.company}</dd>
              </div>
            )}
            {project.scope && (
              <div>
                <dt>Объём работы</dt>
                <dd>{project.scope.join(" · ")}</dd>
              </div>
            )}
          </dl>
        )}
      </Container>

      <CaseBlocks blocks={project.blocks} />
      <NextProject next={project.next} />
    </main>
  );
}
