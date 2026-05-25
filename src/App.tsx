import "./App.css";
import { ComoFunciona } from "./Components/ComoFuncionaSection";
// import { Contacto } from "./Components/ContactoSection";
// import { Escuchame } from "./Components/EscuchameSection";
// import { Footer } from "./Components/FooterSection";
import { Hero } from "./Components/HeroSection";
import { Marquee } from "./Components/MarqueeSection";
import { Nav } from "./Components/NavSection";
import { Precios } from "./Components/PreciosSection";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <ComoFunciona />
      <Precios />
      {/* <Escuchame /> */}
      {/* <Contacto /> */}
      {/* <Footer /> */}
    </>
  );
}

export default App;
