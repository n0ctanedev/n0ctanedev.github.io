import { useCallback, useEffect, useRef, useState } from "react";
import { GlitchText } from "./GlitchText";
import { Hexagons } from "./Hexagons";

const BASE_FS = 100;

export default function PortfolioHero() {
  const boxRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [topFS, setTopFS] = useState(0);
  const [bottomFS, setBottomFS] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const compute = useCallback(() => {
    const box = boxRef.current;
    const top = topRef.current;
    const bottom = bottomRef.current;
    if (!box || !top || !bottom) return;

    const boxW = box.clientWidth;
    const topW = top.scrollWidth;
    const bottomW = bottom.scrollWidth;

    if (topW > 0 && bottomW > 0) {
      setTopFS(Math.round(BASE_FS * (boxW / topW)));
      setBottomFS(Math.round(BASE_FS * (boxW / bottomW)));
    }
  }, []);

  useEffect(() => {
    let active = true;
    const update = () => {
      if (active) compute();
    };

    // The measured line contains both a custom font and a character image.
    // Re-measure after both assets settle so the first fallback-font/image
    // dimensions can never become the permanent hero size.
    update();
    const box = boxRef.current;
    if (!box) return;
    const ro = new ResizeObserver(update);
    ro.observe(box);

    const measurementImage = topRef.current?.querySelector("img");
    if (measurementImage?.complete) {
      update();
    } else {
      measurementImage?.addEventListener("load", update, { once: true });
    }
    void measurementImage?.decode().then(update, update);

    const fonts = document.fonts;
    void fonts.load(`${BASE_FS}px "Circuit Forem"`).then(update, update);
    void fonts.ready.then(update);
    fonts.addEventListener("loadingdone", update);

    return () => {
      active = false;
      ro.disconnect();
      measurementImage?.removeEventListener("load", update);
      fonts.removeEventListener("loadingdone", update);
    };
  }, [compute]);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMouse = (e: MouseEvent) => {
      if (motionPreference.matches) return;
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMousePos({ x: 0.5, y: 0.5 });
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    return () => {
      window.removeEventListener("mousemove", onMouse);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  const textVisible = topFS > 0 && bottomFS > 0;

  return (
    <div className="relative overflow-hidden">
      <div className="relative min-h-svh">
        <img
          data-hero-background="dark"
          src="/backgrounds/hero-dark.webp"
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            transform: `translate(${(mousePos.x - 0.5) * 20}px, ${(mousePos.y - 0.5) * 20}px) scale(1.09)`,
            transition: "transform 0.15s ease-out",
          }}
        />
        <img
          data-hero-background="light"
          src="/backgrounds/hero-light.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            transform: `translate(${(mousePos.x - 0.5) * 20}px, ${(mousePos.y - 0.5) * 20}px) scale(1.09)`,
            transition: "transform 0.15s ease-out",
          }}
        />
        <div data-hero-overlay className="absolute inset-0" />
        <div data-hero-backdrop aria-hidden="true" className="absolute inset-0" />

        <Hexagons
          hexColor="transparent"
          hexBorderColor="rgba(0,243,255,0.15)"
          hexSize={40}
          borderWidth={1}
          hoverEffect={false}
          borderGlowEffect
          borderGlowColor="#00f3ff"
          borderGlowRadius={10}
          overlay
        />

        <div className="relative z-10 flex min-h-svh items-center justify-center p-4">
          <div
            ref={boxRef}
            className="relative"
            style={{
              width: "clamp(47dvw, 600px, 97dvw)",
            }}
          >
            <div
              ref={topRef}
              aria-hidden
              className="absolute left-0 top-0"
              data-hero-measurement="top"
              style={{
                opacity: 0,
                pointerEvents: "none",
                fontFamily: "var(--font-circuit-forem)",
                fontWeight: 900,
                lineHeight: 1,
                whiteSpace: "nowrap",
                fontSize: BASE_FS,
              }}
            >
              <div className="flex" style={{ gap: "0.2em", alignItems: "center" }}>
                <span>I</span>
                <img
                  src="/images/N0ctane-sitting.webp"
                  alt=""
                  style={{ height: BASE_FS * 1.08, width: "auto" }}
                />
                <span>AM</span>
              </div>
            </div>
            <div
              ref={bottomRef}
              aria-hidden
              className="absolute left-0 top-0"
              data-hero-measurement="bottom"
              style={{
                opacity: 0,
                pointerEvents: "none",
                fontFamily: "var(--font-circuit-forem)",
                fontWeight: 900,
                lineHeight: 1,
                whiteSpace: "nowrap",
                fontSize: BASE_FS,
              }}
            >
              N0ctane
            </div>

            <div
              style={{
                opacity: textVisible ? 1 : 0,
                transition: "opacity 0.3s ease",
              }}
            >
              <div
                className="flex"
                data-hero-line="top"
                style={{
                  gap: "0.2em",
                  alignItems: "center",
                  fontSize: topFS || BASE_FS,
                  fontFamily: "var(--font-circuit-forem)",
                  fontWeight: 900,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                <span>I</span>
                <img
                  src="/images/N0ctane-sitting.webp"
                  alt=""
                  style={{ height: (topFS || BASE_FS) * 1.08, width: "auto" }}
                />
                <span>AM</span>
              </div>
              <div
                data-hero-line="bottom"
                style={{
                  fontSize: bottomFS || BASE_FS,
                  fontFamily: "var(--font-circuit-forem)",
                  fontWeight: 900,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                <GlitchText
                  text="N0ctane"
                  mode="active"
                  colorA="#b66cff"
                  colorB="#20f5df"
                  glowColor="#a855f7"
                  neon
                  neonFlicker
                >
                  N0ctane
                </GlitchText>
              </div>
            </div>
          </div>
          <a className="hero-scroll-cue" href="#home-intro" aria-label="Scroll to explore the portfolio">
            <span>SCROLL TO EXPLORE</span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 3v12M5 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

    </div>
  );
}
