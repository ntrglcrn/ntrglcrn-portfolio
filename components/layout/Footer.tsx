import { home } from "@/content/home";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="footer">
      <Container className="footer__grid">
        <div>
          <strong>{site.name}</strong>
          <p>{home.footer.note}</p>
        </div>
        <div>
          <p>{site.city}</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className="footer__socials">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
            >
              {social.label}
            </a>
          ))}
        </div>
        <a className="footer__top" href="#top">
          {home.footer.backToTop} ↑
        </a>
      </Container>
      <Container className="footer__bottom">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{home.footer.copyright}</span>
      </Container>
    </footer>
  );
}
