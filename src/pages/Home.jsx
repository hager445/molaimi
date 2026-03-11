import React from "react";
import Hero from "../features/Home/components/Hero";
import Packages from "../features/Home/components/Packages";
import WhyUs from "../features/Home/components/WhyUs";
import Reviews from "../features/Home/components/Reviews";
import Steps from "../features/Home/components/Steps";
import Benefits from "../features/Home/components/Benefits";

export default function Home() {
  return (
    <>
      <Hero />
      <Packages />
      <WhyUs />
      <Reviews />
      <Steps />
      <Benefits />
    </>
  );
}
