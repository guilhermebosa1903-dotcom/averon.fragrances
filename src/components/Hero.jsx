import { useEffect, useRef } from "react";
import heroBg from "../assets/hero-bg.jpg";
import logoAA from "../assets/logo-aa.webp";
import "./Hero.css";

export default function Hero() {
  const heroRef = useRef(null);
  const logoRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const logo = logoRef.current;
    const bg = bgRef.current;
    if (!hero || !logo || !bg) return;

    let raf = null;
    let px = 0.5;
    let py = 0.5;
    let tx = 0.5;
    let ty = 0.5;

    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      tx = (e.clientX - rect.left) / rect.width;
      ty = (e.clientY - rect.top) / rect.height;
    };

    const onLeave = () => {
      tx = 0.5;
      ty = 0.5;
    };

    const tick = () => {
      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;

      const rotX = (py - 0.5) * -10;
      const rotY = (px - 0.5) * 14;
      logo.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      logo.style.setProperty("--shine-x", `${px * 100}%`);
      logo.style.setProperty("--shine-y", `${py * 100}%`);

      bg.style.transform = `translate3d(${(px - 0.5) * -18}px, ${(py - 0.5) * -18}px, 0) scale(1.08)`;

      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const scrolled = Math.min(window.scrollY / (window.innerHeight || 1), 1);
      hero.style.setProperty("--scroll", scrolled.toString());
    };

    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" ref={heroRef} className="hero">
      <div className="hero__bg-wrap">
        <img ref={bgRef} className="hero__bg" src={heroBg} alt="" aria-hidden="true" />
      </div>
      <div className="hero__scrim" />
      <div className="hero__vignette" />

      <div className="hero__logo-stage">
        <div ref={logoRef} className="hero__logo">
          <img className="hero__logo-img" src={logoAA} alt="Averon Fragrances" />
          <div className="hero__logo-shine" aria-hidden="true" />
        </div>
      </div>

      <div className="hero__floor" />
    </section>
  );
}
