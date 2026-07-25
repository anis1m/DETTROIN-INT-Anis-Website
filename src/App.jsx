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
import StudentLife from "./Components/StudentLife";
import AchievementsNumbers from "./Components/AchievementsNumbers";
import ParentTestimonials from "./Components/ParentTestimonials";
import AdmissionCTA from "./Components/AdmissionCTA";
import FAQ from "./Components/FAQ";
import Footer from "./Components/Footer";
import AdmissionEnquiry from "./Components/AdmissionEnquiry";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <HeroSection />
      <AdmissionEnquiry />
      <TrustIndicators />
      <AboutSchool />
      <WhyChooseExcellence />
      <AcademicPrograms />
      <CampusFacilities />
      <StudentLife />
      <AchievementsNumbers />
      <ParentTestimonials />
      <AdmissionCTA />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;
