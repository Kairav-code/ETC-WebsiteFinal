import { useMemo, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";

interface Props {
  onEnter: () => void;
}

/* ─── Comedy Mask SVG ─── */
function ComedyMask() {
  return (
    <svg viewBox="0 0 80 94" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_18px_rgba(200,155,60,0.35)]">
      {/* hanging ring */}
      <circle cx="40" cy="5" r="4" fill="none" stroke="rgba(200,155,60,0.7)" strokeWidth="1.4"/>
      {/* face */}
      <ellipse cx="40" cy="52" rx="30" ry="36" fill="rgba(15,5,7,0.92)" stroke="rgba(200,155,60,0.65)" strokeWidth="1.3"/>
      {/* brow arches – raised (joyful) */}
      <path d="M 18 38 Q 26 31 34 37" stroke="rgba(200,155,60,0.75)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      <path d="M 46 37 Q 54 31 62 38" stroke="rgba(200,155,60,0.75)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      {/* eyes */}
      <ellipse cx="26" cy="44" rx="5.5" ry="6.5" fill="none" stroke="rgba(200,155,60,0.7)" strokeWidth="1.1"/>
      <ellipse cx="54" cy="44" rx="5.5" ry="6.5" fill="none" stroke="rgba(200,155,60,0.7)" strokeWidth="1.1"/>
      <ellipse cx="26" cy="45" rx="2.8" ry="3.2" fill="rgba(200,155,60,0.3)"/>
      <ellipse cx="54" cy="45" rx="2.8" ry="3.2" fill="rgba(200,155,60,0.3)"/>
      {/* smile – wide upward curve */}
      <path d="M 22 62 Q 40 78 58 62" stroke="rgba(200,155,60,0.8)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* cheek roses */}
      <circle cx="16" cy="58" r="2.5" fill="rgba(200,100,80,0.18)"/>
      <circle cx="64" cy="58" r="2.5" fill="rgba(200,100,80,0.18)"/>
      {/* chin curve */}
      <path d="M 24 78 Q 40 86 56 78" stroke="rgba(200,155,60,0.25)" strokeWidth="0.8" fill="none"/>
    </svg>
  );
}

/* ─── Tragedy Mask SVG ─── */
function TragedyMask() {
  return (
    <svg viewBox="0 0 80 94" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_18px_rgba(200,155,60,0.3)]">
      {/* hanging ring */}
      <circle cx="40" cy="5" r="4" fill="none" stroke="rgba(200,155,60,0.6)" strokeWidth="1.4"/>
      {/* face */}
      <ellipse cx="40" cy="52" rx="30" ry="36" fill="rgba(8,3,4,0.94)" stroke="rgba(200,155,60,0.55)" strokeWidth="1.3"/>
      {/* brow arches – downturned (sorrowful) */}
      <path d="M 18 36 Q 26 42 34 37" stroke="rgba(200,155,60,0.65)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      <path d="M 46 37 Q 54 42 62 36" stroke="rgba(200,155,60,0.65)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      {/* eyes – downward inner corners */}
      <path d="M 20 44 Q 26 40 32 45" stroke="rgba(200,155,60,0.6)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
      <path d="M 48 45 Q 54 40 60 44" stroke="rgba(200,155,60,0.6)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
      <ellipse cx="26" cy="45" rx="2.8" ry="2.8" fill="rgba(200,155,60,0.25)"/>
      <ellipse cx="54" cy="45" rx="2.8" ry="2.8" fill="rgba(200,155,60,0.25)"/>
      {/* tear streaks */}
      <path d="M 26 48 Q 24 55 22 62" stroke="rgba(200,155,60,0.22)" strokeWidth="0.9" strokeLinecap="round"/>
      <path d="M 54 48 Q 56 55 58 62" stroke="rgba(200,155,60,0.22)" strokeWidth="0.9" strokeLinecap="round"/>
      {/* frown */}
      <path d="M 22 66 Q 40 54 58 66" stroke="rgba(200,155,60,0.7)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* chin curve */}
      <path d="M 24 78 Q 40 84 56 78" stroke="rgba(200,155,60,0.2)" strokeWidth="0.8" fill="none"/>
    </svg>
  );
}

/* ─── Single hanging mask (string + mask swing as one unit) ─── */
function HangingMask({
  side,
  stringHeight,
  maskW,
  style,
}: {
  side: "left" | "right";
  stringHeight: number;
  maskW: number;
  style?: React.CSSProperties;
}) {
  const animClass = side === "left" ? "mask-sway-left" : "mask-sway-right";
  return (
    /* Outer anchor: fixed position, no transform except the translate-center */
    <div
      className="absolute pointer-events-none"
      style={{ ...style }}
    >
      {/* The whole string+mask unit swings together from the top */}
      <div
        className={animClass}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transformOrigin: "top center",
        }}
      >
        {/* string */}
        <div
          style={{
            width: "1px",
            height: stringHeight,
            flexShrink: 0,
            background:
              "linear-gradient(to bottom, rgba(200,155,60,0.75), rgba(200,155,60,0.25))",
          }}
        />
        {/* mask — ring at SVG top overlaps the string end by ~4px */}
        <div style={{ width: maskW, marginTop: "-5px" }}>
          {side === "left" ? <ComedyMask /> : <TragedyMask />}
        </div>
      </div>
    </div>
  );
}

/* ─── Spotlight beam (cone) ─── */
function SpotlightBeam({
  fromX,
  fromY,
  toX,
  toY,
  width,
  opacity,
}: {
  fromX: number; // % from left
  fromY: number; // % from top
  toX: number;
  toY: number;
  width: number; // px spread at bottom
  opacity: number;
}) {
  // We draw a trapezoid using clip-path on a tall div
  const heightPct = toY - fromY;
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${fromX}%`,
        top: `${fromY}%`,
        width: `${width}px`,
        height: `${heightPct}%`,
        transform: `translateX(-50%) rotate(${(toX - fromX) * 0.3}deg)`,
        transformOrigin: "top center",
        opacity,
        background:
          "linear-gradient(to bottom, rgba(243,230,208,0.28) 0%, rgba(243,230,208,0.1) 40%, rgba(200,155,60,0.04) 80%, transparent 100%)",
        clipPath: "polygon(44% 0%, 56% 0%, 100% 100%, 0% 100%)",
        filter: "blur(2px)",
      }}
    />
  );
}

/* ─── Stage backdrop ─── */
function StageBackdrop({ masksOpacity }: { masksOpacity: any }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#0a0606]">
      {/* depth gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 70% at 50% 100%, #1a0a0c 0%, #0a0606 60%, #050202 100%)",
        }}
      />
      {/* ambient drifting spots */}
      <div className="stage-spot-1 absolute inset-0" />
      <div className="stage-spot-2 absolute inset-0" />
      {/* haze */}
      <div className="stage-haze absolute inset-x-0 bottom-0 h-1/2" />
      {/* floor highlight */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[color:var(--color-gold)]/10 to-transparent" />

      {/* ── Theatrical spotlights + masks ── */}
      <motion.div
        style={{ opacity: masksOpacity }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Left spotlight cone — angled inward toward EXPRESSIONS text */}
        <SpotlightBeam fromX={31} fromY={0} toX={48} toY={72} width={340} opacity={1} />
        {/* Right spotlight cone */}
        <SpotlightBeam fromX={69} fromY={0} toX={52} toY={72} width={340} opacity={1} />

        {/* Inner bright core of each beam */}
        <SpotlightBeam fromX={31} fromY={0} toX={49} toY={68} width={120} opacity={0.7} />
        <SpotlightBeam fromX={69} fromY={0} toX={51} toY={68} width={120} opacity={0.7} />

        {/* Left hanging mask — comedy */}
        <HangingMask
          side="left"
          stringHeight={120}
          maskW={58}
          style={{ top: "0%", left: "30%", transform: "translateX(-50%)" }}
        />

        {/* Right hanging mask — tragedy */}
        <HangingMask
          side="right"
          stringHeight={120}
          maskW={58}
          style={{ top: "0%", left: "70%", transform: "translateX(-50%)" }}
        />

        {/* Soft pool of light where beams hit the text area */}
        <div
          className="absolute"
          style={{
            left: "50%",
            top: "55%",
            transform: "translate(-50%, -50%)",
            width: "60%",
            height: "30%",
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(243,230,208,0.12) 0%, transparent 70%)",
          }}
        />
      </motion.div>
    </div>
  );
}

/* ─── Main component ─── */
export default function ExpressionsLanding({ onEnter }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const SCROLL_VH = 320;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 28,
    mass: 1.2,
  });

  const leftX = useTransform(
    progress,
    [0, 0.1, 0.3, 0.6, 0.8, 1],
    ["0%", "-1.5%", "-8%", "-65%", "-100%", "-105%"]
  );
  const rightX = useTransform(
    progress,
    [0, 0.1, 0.3, 0.6, 0.8, 1],
    ["0%", "1.5%", "8%", "65%", "100%", "105%"]
  );
  const curtainScaleY = useTransform(progress, [0, 0.6, 1], [1, 1.015, 1.02]);
  const leftSkew = useTransform(progress, [0, 0.5, 1], [0, -1.2, 0]);
  const rightSkew = useTransform(progress, [0, 0.5, 1], [0, 1.2, 0]);

  const titleOpacity = useTransform(progress, [0, 1], [0, 0]);
  const titleY = useTransform(progress, [0, 1], [0, 0]);

  // Stage content (hero text + button) fades in when curtains open
  const stageOpacity = useTransform(progress, [0.78, 0.92], [0, 1]);
  const stageY = useTransform(progress, [0.78, 0.95], [24, 0]);

  // Spotlights + masks: fade in slightly earlier so they're visible as curtains part
  const masksOpacity = useTransform(progress, [0.6, 0.88], [0, 1]);

  const sceneTint = useTransform(progress, [0, 0.7, 1], [0.0, 0.1, 0.35]);
  const sceneTintBg = useTransform(sceneTint, (v) => `rgba(0,0,0,${v})`);
  const spotlightOpacity = useTransform(progress, [0, 0.6], [1, 0]);
  const dustOpacity = useTransform(progress, [0, 0.4], [1, 0]);
  const scrollCueOpacity = useTransform(progress, [0, 0.06, 0.12], [1, 1, 0]);

  const dust = useMemo(
    () =>
      Array.from({ length: 22 }).map(() => ({
        left: Math.random() * 100,
        delay: Math.random() * 14,
        duration: 14 + Math.random() * 12,
        size: 1 + Math.random() * 2,
        opacity: 0.25 + Math.random() * 0.4,
      })),
    []
  );

  const [opened, setOpened] = useState(false);
  useMotionValueEvent(progress, "change", (v) => setOpened(v > 0.9));

  return (
    <div ref={containerRef} className="relative" style={{ height: `${SCROLL_VH}vh` }}>
      <div className="sticky top-0 h-screen w-screen overflow-hidden bg-stage">

        {/* Stage backdrop — contains spotlights + masks */}
        <StageBackdrop masksOpacity={masksOpacity} />

        {/* Stage hero text + enter button */}
        <motion.div
          style={{ opacity: stageOpacity, y: stageY }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
        >
          <p
            className="mb-3 text-xs tracking-[0.5em] text-[color:var(--color-gold)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            DELHI PUBLIC SCHOOL R.K. PURAM
          </p>
          <h2
            className="text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[0.18em] text-[color:var(--color-ivory)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            EXPRESSIONS
          </h2>
          <p
            className="mt-2 text-[clamp(1rem,2vw,1.5rem)] tracking-[0.45em] text-[color:var(--color-gold-soft)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            THEATRE CLUB
          </p>

          <div className="my-10 h-px w-24 bg-gradient-to-r from-transparent via-[color:var(--color-gold)] to-transparent" />

          <p
            className="max-w-xl text-[clamp(1.15rem,2.2vw,1.75rem)] italic leading-snug text-[color:var(--color-ivory)]/90"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            "Respect the Stage<br />and the Stage will Respect You."
          </p>

          <button
            className="pointer-events-auto mt-12 border border-[color:var(--color-gold)]/70 bg-transparent px-9 py-3.5 text-xs tracking-[0.4em] text-[color:var(--color-gold-soft)] transition-all duration-500 hover:border-[color:var(--color-gold)] hover:bg-[color:var(--color-gold)]/20 hover:text-[color:var(--color-ivory)] hover:shadow-[0_0_30px_rgba(200,155,60,0.25)]"
            style={{ fontFamily: "var(--font-display)" }}
            onClick={onEnter}
          >
            ENTER THE STORY
          </button>
        </motion.div>

        {/* Top spotlight overlay (scene 1 pre-open) */}
        <motion.div
          style={{ opacity: spotlightOpacity }}
          className="spotlight-top pointer-events-none absolute inset-0 z-10"
        />

        {/* Dust particles */}
        <motion.div
          style={{ opacity: dustOpacity }}
          className="pointer-events-none absolute inset-0 z-10"
        >
          {dust.map((d, i) => (
            <span
              key={i}
              className="dust-particle"
              style={{
                left: `${d.left}%`,
                bottom: `-10px`,
                width: `${d.size}px`,
                height: `${d.size}px`,
                opacity: d.opacity,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
              }}
            />
          ))}
        </motion.div>

        {/* Scene 1 title (hidden during open) */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
        >
          <p
            className="mb-6 text-[0.7rem] tracking-[0.55em] text-[color:var(--color-gold-soft)]/90"
            style={{ fontFamily: "var(--font-display)" }}
          >
            DELHI PUBLIC SCHOOL
            <span className="mx-3 text-[color:var(--color-gold)]/70">·</span>
            R.K. PURAM
          </p>
          <h1
            className="text-[clamp(3rem,11vw,9rem)] font-bold leading-none tracking-[0.16em] text-[color:var(--color-ivory)] drop-shadow-[0_4px_30px_rgba(0,0,0,0.7)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            EXPRESSIONS
          </h1>
          <div className="mt-4 h-px w-20 bg-[color:var(--color-gold)]/70" />
          <p
            className="mt-3 text-sm italic tracking-wider text-[color:var(--color-ivory)]/80"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            A theatrical experience
          </p>
        </motion.div>

        {/* LEFT CURTAIN */}
        <motion.div
          style={{ x: leftX, scaleY: curtainScaleY, skewX: leftSkew }}
          className="absolute inset-y-0 left-0 z-30 w-[52%] origin-left will-change-transform"
        >
          <div className="fabric-breathe-left curtain-fabric relative h-full w-full">
            <div className="curtain-tie absolute right-3 top-[18%] h-28 w-1.5 rounded-full opacity-90" />
            <div className="curtain-tie absolute right-2 top-[18%] h-3 w-3 -translate-y-2 rounded-full opacity-90" />
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/70 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[color:var(--color-gold)]/40 to-transparent" />
          </div>
        </motion.div>

        {/* RIGHT CURTAIN */}
        <motion.div
          style={{ x: rightX, scaleY: curtainScaleY, skewX: rightSkew }}
          className="absolute inset-y-0 right-0 z-30 w-[52%] origin-right will-change-transform"
        >
          <div className="fabric-breathe-right curtain-fabric relative h-full w-full">
            <div className="curtain-tie absolute left-3 top-[18%] h-28 w-1.5 rounded-full opacity-90" />
            <div className="curtain-tie absolute left-2 top-[18%] h-3 w-3 -translate-y-2 rounded-full opacity-90" />
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/70 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[color:var(--color-gold)]/40 to-transparent" />
          </div>
        </motion.div>

        {/* Scene tint overlay */}
        <motion.div
          style={{ backgroundColor: sceneTintBg }}
          className="pointer-events-none absolute inset-0 z-[35]"
        />

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-10 z-50 flex flex-col items-center"
        >
          <span
            className="scroll-hint text-[0.65rem] tracking-[0.5em] text-[color:var(--color-gold-soft)]/80"
            style={{ fontFamily: "var(--font-display)" }}
          >
            SCROLL TO CONTINUE
          </span>
          <span className="scroll-hint mt-2 text-[color:var(--color-gold)]/70">&#8595;</span>
        </motion.div>
      </div>
    </div>
  );
}
