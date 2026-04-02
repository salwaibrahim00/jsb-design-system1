"use client";

import { useEffect, useRef } from "react";
import Sidebar from "./components/sections/Sidebar";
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

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const elements = main.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: main,
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: "var(--color-background)",
        overflow: "hidden", // ✅ prevents any outer scroll
      }}
    >
      <Sidebar />

      <main
        ref={mainRef}
        style={{
          flex: 1,
          overflowY: "auto",
          minHeight: 0,
          minWidth: 0, // ✅ THE fix — prevents content clipping on the left
        }}
      >
        <Navbar />
        <Hero />
        <Breadcrumb />

        <div id="colors" data-reveal><ColorPalette /></div>
        <div id="type" data-reveal><Typography /></div>
        <div id="spacing" data-reveal><SpacingScale /></div>
        <div id="badges" data-reveal><BadgesShowcase /></div>
        <div id="buttons" data-reveal><ButtonsShowcase /></div>
        <div id="cards" data-reveal><CardsShowcase /></div>
        <div id="forms" data-reveal><FormsShowcase /></div>
        <div id="alerts" data-reveal><AlertsShowcase /></div>
        <div id="tables" data-reveal><TableShowcase /></div>
        <div id="modals" data-reveal><ModalShowcase /></div>
        <div id="toasts" data-reveal><ToastShowcase /></div>

        <Footer />
      </main>
    </div>
  );
}