import Reveal from "./Reveal";
import "./Compromisso.css";

const CARDS = [
  {
    title: "Condições Comerciais",
    text: "Oferecemos negociações personalizadas, considerando volume de compras, recorrência, mix de produtos e potencial da parceria, sempre buscando relações comerciais de longo prazo.",
  },
  {
    title: "Garantia",
    text: "Assumimos total responsabilidade pelo processo de compra, desde a separação até a entrega. Em caso de qualquer ocorrência, nossa equipe presta suporte rápido para garantir uma solução eficiente.",
  },
  {
    title: "Suporte Pós-Venda",
    text: "Nosso relacionamento continua após a venda. Mantemos comunicação direta para acompanhamento de pedidos, reposições, lançamentos, cotações e suporte contínuo ao parceiro.",
  },
];

export default function Compromisso() {
  return (
    <section id="compromisso" className="section compromisso">
      <div className="container">
        <div className="compromisso__head">
          <Reveal as="p" className="eyebrow">
            Compromisso de Parceria
          </Reveal>
          <Reveal as="h2" delay={0.06} className="compromisso__title">
            Uma parceria pensada
            <br />
            para durar.
          </Reveal>
        </div>

        <div className="compromisso__list">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={0.08 + i * 0.08} className="cm-row">
              <span className="cm-row__bar" aria-hidden="true" />
              <h3 className="cm-row__title">{c.title}</h3>
              <p className="cm-row__text">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
