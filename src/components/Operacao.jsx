import Reveal from "./Reveal";
import "./Operacao.css";

const CARDS = [
  {
    n: "Estoque",
    text: "Mantemos um estoque constantemente atualizado, com ampla disponibilidade de produtos e reposição frequente para garantir agilidade no abastecimento do seu negócio.",
  },
  {
    n: "Logística",
    text: "Realizamos envios para todo o Brasil com Correios e transportadoras parceiras. Pedidos confirmados dentro do horário operacional são processados com prioridade para reduzir o prazo de entrega.",
  },
  {
    n: "Atendimento Comercial",
    text: "Cada parceiro recebe um atendimento consultivo e personalizado, com cotações desenvolvidas de acordo com o perfil do seu negócio e sua demanda.",
  },
];

export default function Operacao() {
  return (
    <section id="operacao" className="section operacao">
      <div className="container">
        <div className="operacao__head">
          <Reveal as="p" className="eyebrow">
            Nossa Operação
          </Reveal>
          <Reveal as="h2" delay={0.06} className="operacao__title">
            Rapidez, organização e segurança
            <br />
            em cada etapa da compra.
          </Reveal>
          <Reveal as="p" delay={0.12} className="operacao__lede">
            Estruturamos nossa operação para proporcionar rapidez, organização e
            segurança em todas as etapas da compra. Cada parceiro conta com
            atendimento dedicado, desde a cotação até o pós-venda.
          </Reveal>
        </div>

        <div className="operacao__cards">
          {CARDS.map((c, i) => (
            <Reveal key={c.n} delay={0.1 + i * 0.08} className="op-card">
              <span className="op-card__mark" aria-hidden="true" />
              <h3 className="op-card__title">{c.n}</h3>
              <p className="op-card__text">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
