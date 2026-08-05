import Reveal from "./Reveal";
import "./Cotacao.css";

const WHATSAPP_NUMBER = "5541998188680";
const WHATSAPP_MESSAGE =
  "Olá! Gostaria de solicitar uma cotação de perfumes na Averon Fragrances.";

export default function Cotacao() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section id="cotacao" className="section cotacao">
      <div className="container cotacao__panel">
        <div className="cotacao__glow" aria-hidden="true" />
        <Reveal as="p" className="eyebrow">
          Solicite uma Cotação
        </Reveal>
        <Reveal as="h2" delay={0.06} className="cotacao__title">
          Sua cotação, montada
          <br />
          sob medida.
        </Reveal>
        <Reveal as="p" delay={0.12} className="cotacao__lede">
          Informe as marcas ou fragrâncias desejadas e nossa equipe preparará
          uma cotação personalizada, com condições exclusivas para o seu
          negócio.
        </Reveal>
        <Reveal delay={0.2}>
          <a className="cotacao__btn" href={href} target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
            <span className="cotacao__btn-arrow">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
