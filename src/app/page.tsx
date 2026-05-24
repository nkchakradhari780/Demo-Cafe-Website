import React from "react";
import Hero from "@/sections/home/Hero";
import Featured from "@/sections/home/Featured";
import AboutPreview from "@/sections/home/AboutPreview";
import ReservationCTA from "@/sections/home/ReservationCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <AboutPreview />
      <ReservationCTA />
    </>
  );
}
