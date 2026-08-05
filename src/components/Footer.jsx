import Reveal from "./Reveal";
import "./Footer.css";

const WHATSAPP_NUMBER = "5541998188680";
const EMAIL = "averonfragrances@gmail.com";
const INSTAGRAM_HANDLE = "averonfragrances";

const SOCIALS = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M17.47 14.38c-.29-.15-1.7-.84-1.96-.93-.26-.1-.46-.15-.65.15-.2.29-.75.93-.92 1.12-.17.2-.34.22-.63.08-.29-.15-1.22-.45-2.33-1.44-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.48.1-.2.05-.37-.02-.51-.07-.15-.65-1.57-.9-2.15-.24-.57-.48-.49-.65-.5-.17-.01-.37-.01-.56-.01-.2 0-.51.07-.78.37-.26.29-1.02 1-1.02 2.43 0 1.43 1.05 2.82 1.19 3.01.15.2 2.06 3.14 4.99 4.4.7.3 1.24.48 1.67.61.7.22 1.34.19 1.84.12.56-.08 1.7-.7 1.94-1.37.24-.68.24-1.26.17-1.37-.07-.12-.26-.19-.55-.34z"
          fill="currentColor"
        />
        <path
          d="M12.02 2.5c-5.25 0-9.5 4.25-9.5 9.5 0 1.67.44 3.3 1.27 4.73L2.5 21.5l4.9-1.28a9.47 9.47 0 004.62 1.18h.01c5.25 0 9.5-4.25 9.5-9.5s-4.25-9.4-9.51-9.4zm0 17.32a7.9 7.9 0 01-4.03-1.1l-.29-.17-2.9.76.78-2.84-.19-.29a7.9 7.9 0 01-1.21-4.18c0-4.36 3.55-7.91 7.91-7.91 2.11 0 4.09.82 5.58 2.32a7.85 7.85 0 012.32 5.59c0 4.36-3.55 7.82-7.97 7.82z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "E-mail",
    href: `mailto:${EMAIL}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="5" width="18" height="14" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 6.5l8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: `https://instagram.com/${INSTAGRAM_HANDLE}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <Reveal className="footer__company">
          <p className="eyebrow">Informações da Empresa</p>
          <h3 className="footer__name">Averon Fragrances</h3>

          <div className="footer__detail">
            <span className="footer__detail-label">Endereço Comercial</span>
            <p>Rua Marechal Floriano Peixoto, 960</p>
            <p>Foz do Iguaçu — PR</p>
            <p>CEP: 85851-020</p>
          </div>

          <div className="footer__detail">
            <span className="footer__detail-label">CNPJ</span>
            <p>58.345.726/0001-46</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="footer__contact">
          <span className="footer__detail-label">Fale Conosco</span>
          <div className="footer__socials">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="footer__social-btn"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Averon Fragrances. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
