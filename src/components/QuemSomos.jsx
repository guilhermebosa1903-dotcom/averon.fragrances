import Reveal from "./Reveal";
import "./QuemSomos.css";

export default function QuemSomos() {
  return (
    <section id="quem-somos" className="section quemsomos">
      <div className="container quemsomos__grid">
        <Reveal as="p" className="eyebrow">
          Quem Somos
        </Reveal>

        <Reveal as="h2" delay={0.08} className="quemsomos__title">
          Distribuição de alta perfumaria,
          <br />
          feita para quem revende.
        </Reveal>

        <Reveal delay={0.16} className="quemsomos__body">
          <p>
            A <strong>Averon Fragrances</strong> é uma distribuidora especializada em
            perfumes importados, árabes e de nicho, atendendo revendedores em todo o
            Brasil. Com operação no Paraná, oferecemos logística ágil, atendimento
            personalizado e fornecimento seguro para nossos parceiros.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
