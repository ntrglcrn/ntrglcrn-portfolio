import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main id="main-content" className="case">
      <Container className="case-hero">
        <p className="case-kicker">404</p>
        <h1>Страница не найдена</h1>
        <p className="case-summary">Возможно, ссылка устарела или была введена с ошибкой.</p>
      </Container>
    </main>
  );
}
