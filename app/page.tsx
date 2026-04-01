"use client";

import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import Footer from "./components/sections/Footer";

import Breadcrumb from "./components/ui/Breadcrumb";
import ColorPalette from "./components/ui/ColorPalette";
import Typography from "./components/ui/Typography";
import SpacingScale from "./components/ui/SpacingScale";
import BadgesShowcase from "./components/ui/BadgesShowcase";
import ButtonsShowcase from "./components/ui/ButtonsShowcase";
import CardsShowcase from "./components/ui/CardsShowcase";
import FormsShowcase from "./components/ui/FormsShowcase";
import AlertsShowcase from "./components/ui/AlertsShowcase";
import TableShowcase from "./components/ui/TableShowcase";
import ModalShowcase from "./components/ui/ModalShowcase";
import ToastShowcase from "./components/ui/ToastShowcase";
import { useRevealOnScroll } from "./lib/useRevealOnScroll";

export default function Home() {
  useRevealOnScroll();

  return (
    <main>
      <Navbar />
      <Hero />
      <Breadcrumb />

      <div data-reveal>
        <ColorPalette />
      </div>

      <div data-reveal>
        <Typography />
      </div>

      <div data-reveal>
        <SpacingScale />
      </div>

      <div data-reveal>
        <BadgesShowcase />
      </div>

      <div data-reveal>
        <ButtonsShowcase />
      </div>

      <div data-reveal>
        <CardsShowcase />
      </div>

      <div data-reveal>
        <FormsShowcase />
      </div>

      <div data-reveal>
        <AlertsShowcase />
      </div>

      <div data-reveal>
        <TableShowcase />
      </div>

      <div data-reveal>
        <ModalShowcase />
      </div>

      <div data-reveal>
        <ToastShowcase />
      </div>

      <Footer />
    </main>
  );
}