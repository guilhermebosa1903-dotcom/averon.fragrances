import { useState } from "react";
import Reveal from "./Reveal";
import "./FAQ.css";

const ITEMS = [
  {
    q: "Os perfumes são originais?",
    a: "Sim. Trabalhamos exclusivamente com perfumes 100% originais.",
  },
  {
    q: "Existe pedido mínimo?",
    a: "Não exigimos pedido mínimo.",
  },
  {
    q: "Fazem reserva de produtos?",
    a: "Sim, conforme disponibilidade de estoque.",
  },
  {
    q: "Como funciona a reposição?",
    a: "Mantemos reposição frequente, conforme disponibilidade dos fornecedores.",
  },
  {
    q: "Como recebo o catálogo?",
    a: "O catálogo é enviado digitalmente via WhatsApp e atualizado regularmente.",
  },
  {
    q: "Quais transportadoras utilizam?",
    a: "Correios e transportadoras parceiras, conforme a região de entrega.",
  },
  {
    q: "Como funciona a garantia?",
    a: "Em caso de avaria ou divergência, nossa equipe presta todo o suporte necessário até a resolução do ocorrido.",
  },
];

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className={`faq-item ${isOpen ? "is-open" : ""}`}>
      <button className="faq-item__q" onClick={onToggle} aria-expanded={isOpen}>
        <span>{item.q}</span>
        <span className="faq-item__icon" aria-hidden="true" />
      </button>
      <div className="faq-item__a-wrap">
        <p className="faq-item__a">{item.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq">
      <div className="container faq__grid">
        <div className="faq__head">
          <Reveal as="p" className="eyebrow">
            Perguntas Frequentes
          </Reveal>
          <Reveal as="h2" delay={0.06} className="faq__title">
            Dúvidas comuns
            <br />
            de quem revende.
          </Reveal>
        </div>

        <Reveal delay={0.1} className="faq__list">
          {ITEMS.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
