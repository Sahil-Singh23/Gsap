import { useState } from "react";
import "./App.css";
import { Navbar } from "./sections/nav";
import { Hero } from "./sections/hero";
import { ComingSoon } from "./sections/comingsoon";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins once at module load
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <ComingSoon></ComingSoon>
    </>
  );
}

export default App;
