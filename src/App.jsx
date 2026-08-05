import Nav from "./components/Nav";
import Hero from "./components/Hero";
import QuemSomos from "./components/QuemSomos";
import Operacao from "./components/Operacao";
import Marcas from "./components/Marcas";
import Compromisso from "./components/Compromisso";
import Cotacao from "./components/Cotacao";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <QuemSomos />
        <Operacao />
        <Marcas />
        <Compromisso />
        <Cotacao />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
