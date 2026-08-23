import Image from "next/image";
import type { CaseBlock, CaseImage, NextProject } from "@/types/content";
import { Container } from "@/components/ui/Container";

const labels = {
  overview: "Обзор",
  context: "Контекст",
  problem: "Проблема",
  result: "Результат / эффект",
} as const;

function Media({ image }: { image: CaseImage }) {
  return (
    <figure className="case-media">
      <Image
        src={image.src}
        alt={image.alt}
        width={1600}
        height={1067}
        sizes="(max-width: 767px) 100vw, 92vw"
      />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

export function CaseBlocks({ blocks }: { blocks?: CaseBlock[] }) {
  return (
    <>
      {blocks?.map((block, index) => {
        if (
          block.type === "overview" ||
          block.type === "context" ||
          block.type === "problem" ||
          block.type === "result"
        )
          return (
            <Container className="case-content" key={`${block.type}-${index}`}>
              <section className="case-text">
                <h2>{labels[block.type]}</h2>
                <p>{block.body}</p>
              </section>
            </Container>
          );
        if (block.type === "product-map")
          return (
            <section className="product-map" key={block.type}>
              <Container>
                <div className="product-map__header">
                  <p>Карта продукта</p>
                  <h2>{block.title}</h2>
                </div>
                {block.image && <Media image={block.image} />}
                <ul>
                  {block.modules.map((module) => (
                    <li
                      className={module === block.current ? "is-current" : ""}
                      key={module}
                    >
                      {module}
                      {module === block.current && <span>Текущий модуль</span>}
                    </li>
                  ))}
                </ul>
              </Container>
            </section>
          );
        if (
          block.type === "system-architecture" ||
          block.type === "flow-diagram"
        )
          return (
            <Container className="case-content" key={`${block.type}-${index}`}>
              <section className="case-structure">
                <h2>{block.title}</h2>
                <ol>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
            </Container>
          );
        if (block.type === "process" || block.type === "key-decisions")
          return (
            <Container className="case-content" key={`${block.type}-${index}`}>
              <section className="case-text">
                <h2>{block.title}</h2>
                <ol>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
            </Container>
          );
        if (block.type === "full-width-media")
          return (
            <Container
              className="case-media case-media--full"
              key={`${block.type}-${index}`}
            >
              <Media image={block.image} />
            </Container>
          );
        if (block.type === "media-grid")
          return (
            <Container
              className="case-images case-images--grid"
              key={`${block.type}-${index}`}
            >
              {block.images.map((image) => (
                <Media image={image} key={image.src} />
              ))}
            </Container>
          );
        if (block.type === "related-project")
          return <RelatedProject key={`${block.type}-${index}`} {...block} />;
        return null;
      })}
    </>
  );
}

function RelatedProject({
  project,
  href,
  explanation,
  cta,
}: Extract<CaseBlock, { type: "related-project" }>) {
  return (
    <Container className="related-project">
      <p>Связанный кейс</p>
      <h2>{project}</h2>
      <p>{explanation}</p>
      <a href={href}>
        {cta}
        <span aria-hidden="true">→</span>
      </a>
    </Container>
  );
}

export function NextProject({ next }: { next?: NextProject }) {
  if (!next) return null;
  const content = (
    <>
      <span>
        <small>
          {next.comingSoon ? "Следующий кейс · скоро" : "Следующий кейс"}
        </small>
        {next.title}
      </span>
      <span aria-hidden="true">{next.comingSoon ? "" : "→"}</span>
    </>
  );
  return (
    <Container className="case-next">
      {next.href ? (
        <a href={next.href}>{content}</a>
      ) : (
        <div aria-label={`${next.title}, скоро`}>{content}</div>
      )}
      <p>{next.description}</p>
    </Container>
  );
}
