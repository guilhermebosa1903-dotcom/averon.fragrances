import { useEffect, useState } from "react";
import "./Nav.css";

const LINKS = [
  { href: "#quem-somos", label: "Quem Somos" },
  { href: "#operacao", label: "Operação" },
  { href: "#marcas", label: "Marcas" },
  { href: "#cotacao", label: "Cotação" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__mark" onClick={(e) => handleClick(e, "#top")}>
          AVERON <span>FRAGRANCES</span>
        </a>

        <nav className="nav__links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => handleClick(e, l.href)}>
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`nav__mobile ${open ? "nav__mobile--open" : ""}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => handleClick(e, l.href)}>
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
