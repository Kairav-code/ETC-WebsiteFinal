import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const lineReveal: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
};

function GoldRule({ delay = 0 }: { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={lineReveal}
      className="my-8 h-px w-20 origin-left"
      style={{ background: "linear-gradient(to right, rgba(200,155,60,0.7), transparent)" }}
    />
  );
}

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 90% at 50% 60%, rgba(92,0,19,0.35) 0%, rgba(10,4,4,0.95) 80%)",
          border: "1px solid rgba(200,155,60,0.15)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-3/4"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 0%, rgba(243,230,208,0.08) 0%, transparent 70%)",
        }}
      />
      {[
        "top-3 left-3 border-t border-l",
        "top-3 right-3 border-t border-r",
        "bottom-3 left-3 border-b border-l",
        "bottom-3 right-3 border-b border-r",
      ].map((pos, i) => (
        <div
          key={i}
          className={`pointer-events-none absolute h-6 w-6 ${pos}`}
          style={{ borderColor: "rgba(200,155,60,0.45)" }}
        />
      ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="h-px w-12 bg-[color:var(--color-gold)]/40" />
        <p
          className="text-center text-[0.6rem] tracking-[0.5em] text-[color:var(--color-gold-soft)]/40"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {label}
        </p>
        <p
          className="text-center text-[0.55rem] tracking-[0.35em] text-[color:var(--color-ivory)]/20"
          style={{ fontFamily: "var(--font-display)" }}
        >
          IMAGERY COMING SOON
        </p>
        <div className="h-px w-12 bg-[color:var(--color-gold)]/40" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
        style={{ background: "linear-gradient(to top, rgba(10,4,4,0.9), transparent)" }}
      />
    </div>
  );
}

/* ─── WHO ARE WE ─── */
function WhoAreWe() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-6 py-28 lg:flex-row lg:items-center lg:gap-20 lg:px-16"
    >
      {/* LEFT: text */}
      <div className="flex-1 lg:max-w-[54%]">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-6 text-[0.65rem] tracking-[0.6em] text-[color:var(--color-gold)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          WHO ARE WE?
        </motion.p>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={lineReveal}
          className="mb-8 h-px w-12 origin-left"
          style={{ background: "linear-gradient(to right, rgba(200,155,60,0.8), transparent)" }}
        />

        <motion.h2
          custom={0.1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-8 text-[clamp(1.8rem,4vw,3rem)] font-medium leading-[1.15] tracking-[0.04em] text-[color:var(--color-ivory)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Expressions Theatre Club
          <br />
          <span className="text-[color:var(--color-gold-soft)]/80">
            is more than performances.
          </span>
        </motion.h2>

        <motion.p
          custom={0.2}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-7 max-w-lg text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.9] text-[color:var(--color-ivory)]/60"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          It is a place where stories are created, voices are discovered,
          and moments become unforgettable.
        </motion.p>

        <motion.p
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-7 max-w-lg text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.9] text-[color:var(--color-ivory)]/60"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          From productions and performances to creative expression and
          stagecraft, the club creates experiences that stay long after the
          curtains close.
        </motion.p>

        <motion.p
          custom={0.4}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-7 max-w-lg text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.9] text-[color:var(--color-ivory)]/60"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          But theatre, to us, has never been limited to the stage.
        </motion.p>

        <motion.p
          custom={0.5}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-7 max-w-lg text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.9] text-[color:var(--color-ivory)]/60"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Every production is built from within — scripted, designed, performed
          and brought to life by the people who call Expressions their own.
          Music, visuals, dance, technology, digital design, storytelling and
          execution come together under one roof.
        </motion.p>

        <motion.p
          custom={0.6}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-lg text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.9] text-[color:var(--color-ivory)]/60"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          We believe in creating before outsourcing, learning before depending,
          and growing together as one ensemble. Every talent finds a place here.
          Every contribution becomes part of the performance.
        </motion.p>
      </div>

      {/* RIGHT: image */}
      <motion.div
        custom={0.25}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="mt-16 w-full flex-1 lg:mt-0 lg:max-w-[42%]"
      >
        <ImagePlaceholder label="REHEARSAL · PERFORMANCE" />
      </motion.div>
    </div>
  );
}

/* ─── WHAT WE DO ─── */
const WHAT_WE_DO = [
  {
    title: "Inter-School Competitions",
    body:
      "Expressions competes at some of the most prestigious inter-school theatre festivals across Delhi, bringing home recognition for direction, performance, writing, and technical excellence.",
  },
  {
    title: "National Stage",
    body:
      "Beyond the school circuit, the club has represented DPS R.K. Puram on national platforms — performing, competing, and collaborating with theatre communities from across the country.",
  },
  {
    title: "Original Productions",
    body:
      "From full-length plays to short-form pieces, Expressions produces original work entirely in-house — scripted, directed, designed, and performed by its own members.",
  },
  {
    title: "Theatron — The Annual Fest",
    body:
      "Theatron is our flagship annual theatre festival — a multi-day celebration of performance, creativity, and community that brings together schools, artists, and audiences.",
  },
];

function WhatWeDo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-6 py-28 lg:flex-row-reverse lg:items-center lg:gap-20 lg:px-16"
    >
      {/* RIGHT (visually): text */}
      <div className="flex-1 lg:max-w-[54%]">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-6 text-[0.65rem] tracking-[0.6em] text-[color:var(--color-gold)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          WHAT WE DO
        </motion.p>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={lineReveal}
          className="mb-8 h-px w-12 origin-left"
          style={{ background: "linear-gradient(to right, rgba(200,155,60,0.8), transparent)" }}
        />

        <motion.h2
          custom={0.1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-10 text-[clamp(1.8rem,4vw,3rem)] font-medium leading-[1.15] tracking-[0.04em] text-[color:var(--color-ivory)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Where talent meets
          <br />
          <span className="text-[color:var(--color-gold-soft)]/80">
            the spotlight.
          </span>
        </motion.h2>

        <div className="flex flex-col gap-8">
          {WHAT_WE_DO.map((item, i) => (
            <motion.div
              key={item.title}
              custom={0.2 + i * 0.1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              <div className="mb-2 flex items-center gap-3">
                <div
                  className="h-px w-5 flex-shrink-0"
                  style={{ background: "rgba(200,155,60,0.6)" }}
                />
                <p
                  className="text-[0.7rem] tracking-[0.4em] text-[color:var(--color-gold-soft)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.title.toUpperCase()}
                </p>
              </div>
              <p
                className="pl-8 text-[clamp(0.9rem,1.3vw,1.05rem)] leading-[1.9] text-[color:var(--color-ivory)]/55"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* LEFT (visually): image */}
      <motion.div
        custom={0.15}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="mt-16 w-full flex-1 lg:mt-0 lg:max-w-[42%]"
      >
        <ImagePlaceholder label="COMPETITION · PERFORMANCE" />
      </motion.div>
    </div>
  );
}

/* ─── MAIN EXPORT ─── */
export default function AboutUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 120% 60% at 80% 30%, rgba(92,0,19,0.1) 0%, transparent 55%), #0a0404",
      }}
    >
      {/* top bleed from landing */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 z-10"
        style={{ background: "linear-gradient(to bottom, rgba(10,4,4,1) 0%, transparent 100%)" }}
      />

      {/* gold top rule */}
      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={lineReveal}
        className="absolute inset-x-0 top-0 h-px origin-left"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(200,155,60,0.5) 30%, rgba(200,155,60,0.5) 70%, transparent)",
        }}
      />

      {/* crimson ambient glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[700px] w-[700px] translate-x-1/3 rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(92,0,19,0.12) 0%, transparent 70%)" }}
      />

      <WhoAreWe />

      {/* section divider */}
      <div
        className="mx-auto max-w-7xl px-6 lg:px-16"
      >
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(200,155,60,0.25) 30%, rgba(200,155,60,0.25) 70%, transparent)",
          }}
        />
      </div>

      <WhatWeDo />

      {/* gold bottom rule */}
      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={lineReveal}
        className="absolute inset-x-0 bottom-0 h-px origin-left"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(200,155,60,0.3) 40%, rgba(200,155,60,0.3) 60%, transparent)",
        }}
      />
    </section>
  );
}
