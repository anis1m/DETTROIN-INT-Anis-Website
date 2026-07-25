import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Header from "./Components/Header";
import HeroSection from "./Components/HeroSection";
import TrustIndicators from "./Components/TrustIndicators";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <HeroSection />
      <TrustIndicators />
    </>
  );
}

export default App;
