import xerjoff from "../assets/logos/xerjoff.webp";
import dior from "../assets/logos/dior.webp";
import ysl from "../assets/logos/ysl.webp";
import rabanne from "../assets/logos/rabanne.webp";
import chanel from "../assets/logos/chanel.webp";
import versace from "../assets/logos/versace.webp";
import nishane from "../assets/logos/nishane.webp";
import matiere from "../assets/logos/matiere_premiere.webp";
import tomford from "../assets/logos/tomford.webp";
import marly from "../assets/logos/parfums_de_marly.webp";
import gritti from "../assets/logos/gritti.webp";
import sospiro from "../assets/logos/sospiro.webp";
import "./Marquee.css";

const LOGOS = [
  { src: xerjoff, alt: "Xerjoff", h: 34 },
  { src: dior, alt: "Dior", h: 40 },
  { src: ysl, alt: "YSL", h: 64 },
  { src: versace, alt: "Versace", h: 66 },
  { src: rabanne, alt: "Rabanne", h: 38 },
  { src: chanel, alt: "Chanel", h: 32 },
  { src: nishane, alt: "Nishane", h: 30 },
  { src: matiere, alt: "Matiere Premiere", h: 46 },
  { src: tomford, alt: "Tom Ford", h: 30 },
  { src: marly, alt: "Parfums de Marly", h: 30 },
  { src: gritti, alt: "Gritti Venetia", h: 58 },
  { src: sospiro, alt: "Sospiro", h: 58 },
];

function Track({ ariaHidden }) {
  return (
    <div className="marquee__track" aria-hidden={ariaHidden}>
      {LOGOS.map((logo, i) => (
        <div className="marquee__item" key={i}>
          <img src={logo.src} alt={logo.alt} style={{ height: `${logo.h}px` }} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee__fade marquee__fade--left" />
      <div className="marquee__fade marquee__fade--right" />
      <div className="marquee__sheen" aria-hidden="true" />
      <div className="marquee__rail">
        <Track />
        <Track ariaHidden="true" />
      </div>
    </div>
  );
}
