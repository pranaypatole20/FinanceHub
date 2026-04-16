import React from "react";
import Header from "../../components/organisms/header";
import HeroSection from "../../components/organisms/heroSection";
import ServicesSection from "../../components/organisms/ServicesSection";
import Footer from "../../components/organisms/footer";

const Home: React.FC = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <ServicesSection/>
      <Footer/>
    </>
  );
};

export default Home;