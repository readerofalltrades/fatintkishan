import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ProgrammingReadme from "../components/ProgrammingReadme";
import "./Hero.css";

const ENGLISH_NAME = "Fatin Tazwar\nKishan.";
const BANGLA_NAME = "ফাতিন তাজওয়ার\nকিষাণ।";

const TYPE_SPEED = 60;
const DELETE_SPEED = 30;

const englishCharacters = Array.from(ENGLISH_NAME);

// Type each Bangla letter together with its combining marks.
const segmenter = new Intl.Segmenter("bn", { granularity: "grapheme" });
const banglaCharacters = Array.from(
  segmenter.segment(BANGLA_NAME),
  ({ segment }) => segment,
);

const EMPTY_STEP = englishCharacters.length;
const FINAL_STEP = EMPTY_STEP + banglaCharacters.length;

function NameLines({ text, typing = false }) {
  const [firstLine, secondLine] = text.split("\n");
  const onSecondLine = secondLine !== undefined;
  const hasPunctuation = /[.।]$/.test(secondLine ?? "");

  const caret = typing ? (
    <span className="hero-name__caret" aria-hidden="true" />
  ) : null;

  return (
    <>
      <span className="hero-name__line">
        {firstLine}
        {!onSecondLine && caret}
      </span>

      <span className="hero-name__line">
        {hasPunctuation ? (
          <>
            {secondLine.slice(0, -1)}
            <span className="hero-name__period">{secondLine.slice(-1)}</span>
          </>
        ) : (
          secondLine
        )}
        {onSecondLine && caret}
      </span>
    </>
  );
}

function HeroName() {
  const [showBangla, setShowBangla] = useState(false);
  const [step, setStep] = useState(0);
  const target = showBangla ? FINAL_STEP : 0;

  useEffect(() => {
    if (step === target) return;

    const direction = step < target ? 1 : -1;
    const deleting = direction === 1 ? step < EMPTY_STEP : step > EMPTY_STEP;

    const timer = window.setTimeout(
      () => setStep(step + direction),
      deleting ? DELETE_SPEED : TYPE_SPEED,
    );

    return () => window.clearTimeout(timer);
  }, [step, target]);

  function switchLanguage(nextBangla) {
    setShowBangla(nextBangla);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(nextBangla ? FINAL_STEP : 0);
    }
  }

  const displayingBangla = step > EMPTY_STEP;
  const typing = step > 0 && step < FINAL_STEP;
  const text = displayingBangla
    ? banglaCharacters.slice(0, step - EMPTY_STEP).join("")
    : englishCharacters.slice(0, EMPTY_STEP - step).join("");

  return (
    <h1 id="hero-title" className="hero-name" aria-label="Fatin Tazwar Kishan">
      <span className="hero-name__reserve" aria-hidden="true">
        <NameLines text={ENGLISH_NAME} />
      </span>

      <span
        className="hero-name__reserve hero-name__bangla"
        lang="bn"
        aria-hidden="true"
      >
        <NameLines text={BANGLA_NAME} />
      </span>

      <button
        type="button"
        className={`hero-name__typed${displayingBangla ? " hero-name__bangla" : ""}`}
        aria-label="Show Fatin Tazwar Kishan in Bangla"
        aria-pressed={showBangla}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") switchLanguage(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") switchLanguage(false);
        }}
        onClick={(event) => {
          if (event.detail === 0 || event.nativeEvent.pointerType !== "mouse") {
            switchLanguage(!showBangla);
          }
        }}
      >
        <span lang={displayingBangla ? "bn" : "en"} aria-hidden="true">
          <NameLines text={text} typing={typing} />
        </span>
      </button>
    </h1>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-frame">
        <header className="hero-meta">
          <p>The Personal Archive</p>
          <span aria-hidden="true">Est. / 01</span>
        </header>

        <div className="hero-content">
          <div className="hero-text">
            <HeroName />

            <p className="hero-subheading">A reader of all trades.</p>

            <p className="hero-tagline">
              Curious by default. Known to segfault occasionally.
            </p>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                Explore my work
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>

              <a href="#blog" className="btn btn-secondary">
                Read my writings
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-interest">
            <ProgrammingReadme />
          </div>
        </div>

        <footer className="hero-index">
          <span>01 / Introduction</span>

          <a href="#about">
            Scroll to explore
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
}
