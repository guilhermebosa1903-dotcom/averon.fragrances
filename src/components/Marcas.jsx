import Reveal from "./Reveal";
import Marquee from "./Marquee";
import "./Marcas.css";

export default function Marcas() {
  return (
    <section id="marcas" className="section marcas">
      <div className="container marcas__head">
        <Reveal as="p" className="eyebrow">
          Marcas Comercializadas
        </Reveal>
        <Reveal as="h2" delay={0.06} className="marcas__title">
          Centenas de fragrâncias.
          <br />
          As principais casas do mundo.
        </Reveal>
        <Reveal as="p" delay={0.12} className="marcas__lede">
          Trabalhamos com centenas de fragrâncias das principais marcas
          internacionais, incluindo perfumes importados, árabes e de nicho.
          Também desenvolvemos catálogos personalizados conforme o interesse de
          cada parceiro.
        </Reveal>
      </div>

      <Reveal delay={0.16}>
        <Marquee />
      </Reveal>
    </section>
  );
}
