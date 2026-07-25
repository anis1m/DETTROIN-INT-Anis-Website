import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Header from "./Components/Header";
import HeroSection from "./Components/HeroSection";
import TrustIndicators from "./Components/TrustIndicators";
import AboutSchool from "./Components/AboutSchool";
import WhyChooseExcellence from "./Components/WhyChooseExcellence";
import AcademicPrograms from "./Components/AcademicPrograms";
import CampusFacilities from "./Components/CampusFacilities";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <HeroSection />
      <TrustIndicators />
      <AboutSchool />
      <WhyChooseExcellence />
      <AcademicPrograms />
      <CampusFacilities />
    </>
  );
}

export default App;
