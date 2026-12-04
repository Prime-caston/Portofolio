"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const panels = {
  career: {
    label: "CAREER HIGHLIGHTS",
    items: [
      "33,643 — CAREER POINTS",
      "5× — NBA CHAMPION",
      "18× — NBA ALL-STAR",
      "81 — SINGLE-GAME HIGH",
    ],
  },
  timeline: {
    label: "A CAREER IN MOMENTS",
    items: [
      "1996 — ENTERED THE NBA STRAIGHT OUT OF HIGH SCHOOL",
      "1996–2016 — 20 SEASONS WITH THE LOS ANGELES LAKERS",
      "2008 & 2012 — OLYMPIC GOLD WITH TEAM USA",
    ],
  },
  legacy: {
    label: "A LASTING LEGACY",
    items: [
      "5× — NBA CHAMPION",
      "2008 — NBA MOST VALUABLE PLAYER",
      "2× — OLYMPIC GOLD MEDALIST",
      "2018 — ACADEMY AWARD WINNER",
    ],
  },
};

const tabs = [
  { id: "career", label: "Career" },
  { id: "timeline", label: "Timeline" },
  { id: "legacy", label: "Legacy" },
];

export default function Home() {
  const [activePanel, setActivePanel] = useState("career");
  const [isArtworkOpen, setIsArtworkOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isArtworkOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsArtworkOpen(false);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previousFocusRef.current?.focus();
    };
  }, [isArtworkOpen]);

  function handleTabKeyDown(event, currentIndex) {
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    setActivePanel(nextTab.id);
    document.getElementById(`tab-${nextTab.id}`)?.focus();
  }

  return (
    <main className="tribute-page" id="top">
      <section className="tribute-hero" aria-labelledby="tribute-title">
        <Image
          src="/kobe-background.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="tribute-background"
        />
        <div className="tribute-shade" aria-hidden="true" />

        <header className="site-header">
          <a className="site-brand" href="#top" aria-label="Kobe Bryant tribute, top">
            <span className="site-brand__mark">KB</span>
            <span className="site-brand__text">
              <strong>THE LEGACY</strong>
              <small>1978 — 2020</small>
            </span>
          </a>
          <nav className="site-nav" aria-label="Page navigation">
            <a href="#story">THE STORY</a>
            <a href="#highlights">CAREER</a>
          </nav>
          <button
            className="artwork-button"
            type="button"
            onClick={() => setIsArtworkOpen(true)}
          >
            VIEW BACKGROUND <span aria-hidden="true">↗</span>
          </button>
        </header>

        <div className="tribute-content">
          <div className="intro" id="story">
            <p className="intro__eyebrow">A TRIBUTE TO A LEGEND</p>
            <h1 id="tribute-title">KOBE BRYANT</h1>
            <p className="intro__nickname">“THE BLACK MAMBA”</p>
            <span className="gold-rule" aria-hidden="true" />
            <p className="intro__copy">
              Drafted straight out of high school in 1996, Kobe Bryant spent all
              20 seasons of his legendary career with the Los Angeles Lakers.
              Known globally for his relentless “Mamba Mentality,” he cemented
              his legacy as one of basketball’s fiercest competitors, winning
              five NBA titles, two Olympic gold medals, and an Academy Award.
            </p>
          </div>

          <section className="highlights" id="highlights" aria-label="Career details">
            <div className="career-tabs" role="tablist" aria-label="Explore the career">
              {tabs.map((tab, index) => (
                <button
                  className={`career-tab${activePanel === tab.id ? " is-active" : ""}`}
                  id={`tab-${tab.id}`}
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activePanel === tab.id}
                  aria-controls="career-panel"
                  tabIndex={activePanel === tab.id ? 0 : -1}
                  onClick={() => setActivePanel(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              className="career-panel"
              id="career-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activePanel}`}
              aria-live="polite"
              tabIndex={0}
            >
              <h2>{panels[activePanel].label}</h2>
              <span className="panel-rule" aria-hidden="true" />
              <ul>
                {panels[activePanel].items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <a className="page-scroll" href="#highlights">
          <span aria-hidden="true">↓</span> EXPLORE THE LEGACY
        </a>
      </section>

      {isArtworkOpen && (
        <div
          className="artwork-viewer"
          role="dialog"
          aria-modal="true"
          aria-label="Full background artwork"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsArtworkOpen(false);
          }}
        >
          <button
            className="artwork-viewer__close"
            type="button"
            ref={closeButtonRef}
            onClick={() => setIsArtworkOpen(false)}
            aria-label="Close background artwork"
          >
            ×
          </button>
          <Image
            src="/kobe-background.jpg"
            alt="Kobe Bryant tribute background artwork"
            fill
            sizes="100vw"
            className="artwork-viewer__image"
          />
        </div>
      )}
    </main>
  );
}
