import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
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

  const next = projects.find(({ slug }) => slug === project.nextProject);
  const sections = [
    ["Обзор", project.overview],
    ["Проблема", project.problem],
    ["Контекст", project.context],
    ["Решение", project.solution],
    ["Результат / эффект", project.result],
  ].filter((section): section is [string, string] => Boolean(section[1]));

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

      <Container className="case-media case-media--hero">
        <Image
          src={project.image}
          alt=""
          width={1600}
          height={1067}
          priority
          sizes="100vw"
        />
      </Container>

      <Container className="case-content">
        {sections.map(([title, body]) => (
          <section className="case-text" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}

        {project.decisions?.length ? (
          <section className="case-text">
            <h2>Ключевые решения</h2>
            <ol>
              {project.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ol>
          </section>
        ) : null}

        {project.metrics?.length ? (
          <section className="case-metrics" aria-label="Влияние проекта">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </section>
        ) : null}
      </Container>

      {project.images?.length ? (
        <Container
          className={`case-images${project.images.length > 1 ? " case-images--grid" : ""}`}
        >
          {project.images.map((image) => (
            <figure className="case-media" key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={1600}
                height={1067}
                sizes="(max-width: 767px) 100vw, 92vw"
              />
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </Container>
      ) : null}

      {next && (
        <Container className="case-next">
          <p>Следующий проект</p>
          <a href={`/work/${next.slug}`}>
            {next.title}
            <span aria-hidden="true">→</span>
          </a>
        </Container>
      )}
    </main>
  );
}
