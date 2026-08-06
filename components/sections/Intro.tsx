import { home } from "@/content/home";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Container } from "@/components/ui/Container";
import { RevealText } from "@/components/ui/RevealText";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Intro() {
  return (
    <Section id="about" className="intro" aria-labelledby="intro-title">
      <Container className="section-grid">
        <SectionLabel>{home.intro.label}</SectionLabel>
        <RevealText className="intro__content">
          <h2 id="intro-title">{home.intro.text}</h2>
          <AnimatedLink href="#contact">{home.intro.linkLabel}</AnimatedLink>
        </RevealText>
      </Container>
    </Section>
  );
}
