import { home } from "@/content/home";
import { site } from "@/content/site";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Container } from "@/components/ui/Container";
import { RevealText } from "@/components/ui/RevealText";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ContactCTA() {
  return (
    <Section id="contact" className="contact" aria-labelledby="contact-title">
      <Container>
        <SectionLabel>{home.contact.label}</SectionLabel>
        <RevealText className="contact__content">
          <h2 id="contact-title">{home.contact.title}</h2>
          <div className="contact__links">
            <AnimatedLink href={`mailto:${site.email}`}>
              {home.contact.emailLabel}
            </AnimatedLink>
            <a href={site.telegram} target="_blank" rel="noreferrer">
              {home.contact.socialLabel}
            </a>
          </div>
          <a className="contact__email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </RevealText>
      </Container>
    </Section>
  );
}
