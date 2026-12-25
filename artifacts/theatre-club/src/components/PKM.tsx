import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, type Variants } from "framer-motion";

/* ── Gallery images — PKM 2024 ── */
import img24Detective   from "@assets/WhatsApp_Image_2026-06-09_at_22.37.00_(3)_1781061135375.jpeg";
import img24WideStage   from "@assets/WhatsApp_Image_2026-06-09_at_22.37.00_(2)_1781061135376.jpeg";
import img24Odyssey     from "@assets/WhatsApp_Image_2026-06-09_at_22.37.00_(1)_1781061135376.jpeg";
import img24FullCast    from "@assets/WhatsApp_Image_2026-06-09_at_22.37.00_1781061135376.jpeg";
import img24Tense       from "@assets/WhatsApp_Image_2026-06-09_at_22.36.58_(1)_1781061135376.jpeg";
import img24Ensemble    from "@assets/WhatsApp_Image_2026-06-09_at_22.36.58_1781061135377.jpeg";
import img24GunScene    from "@assets/WhatsApp_Image_2026-06-09_at_22.36.56_(1)_1781061135377.jpeg";
import img24ThreeActors from "@assets/WhatsApp_Image_2026-06-09_at_22.36.56_1781061135377.jpeg";
import img24Proposal    from "@assets/WhatsApp_Image_2026-06-09_at_22.36.55_1781061135378.jpeg";
import img24Manor       from "@assets/WhatsApp_Image_2026-06-09_at_22.36.52_1781061135378.jpeg";
import img24Finale      from "@assets/WhatsApp_Image_2026-06-09_at_22.36.51_1781061135378.jpeg";
import img24Action      from "@assets/WhatsApp_Image_2026-06-09_at_22.36.50_1781061135378.jpeg";

/* ── Gallery images — PKM 2025 ── */
import imgBirdsEye      from "@assets/WhatsApp_Image_2026-06-09_at_22.23.26_(1)_1781024565609.jpeg";
import imgDetectiveClock from "@assets/WhatsApp_Image_2026-06-09_at_22.23.26_1781024565609.jpeg";
import imgWaitstaff     from "@assets/WhatsApp_Image_2026-06-09_at_22.22.37_(2)_1781024565610.jpeg";
import imgCastScene1    from "@assets/WhatsApp_Image_2026-06-09_at_22.22.37_(1)_1781024565610.jpeg";
import imgFullCast      from "@assets/WhatsApp_Image_2026-06-09_at_22.22.37_1781024565611.jpeg";
import imgBow           from "@assets/WhatsApp_Image_2026-06-09_at_22.22.28_(1)_1781024565611.jpeg";
import imgUmbrella      from "@assets/WhatsApp_Image_2026-06-09_at_22.22.28_1781024565612.jpeg";
import imgDramatic      from "@assets/WhatsApp_Image_2026-06-09_at_22.22.27_(2)_1781024565612.jpeg";
import imgCastScene2    from "@assets/WhatsApp_Image_2026-06-09_at_22.22.27_(1)_1781024565613.jpeg";
import imgWideAudience  from "@assets/WhatsApp_Image_2026-06-09_at_22.22.27_1781024565613.jpeg";
import imgThreeActors   from "@assets/WhatsApp_Image_2026-06-09_at_22.22.26_(1)_1781024565613.jpeg";
import imgWideCast      from "@assets/WhatsApp_Image_2026-06-09_at_22.22.26_1781024565614.jpeg";

/* ── Types ── */
type GalleryItem = { src: string; label: string; wide: boolean };

type PKMEdition = {
  year: number;
  playTitle?: string;
  paras?: string[];
  note?: string;
  gallery?: GalleryItem[];
};

/* ── Design tokens ── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (d: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: d },
  }),
};
const lineReveal: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] } },
};

/* ── Art Poetica events ── */
const AP_EVENTS = [
  { num: "I",   title: "Blend Art",        desc: "A synthesis of visual art forms — participants blended mediums, styles, and messages into a single cohesive artwork that spoke across boundaries." },
  { num: "II",  title: "Artistic Poesy",   desc: "Where verse met canvas. Competitors rendered poetry into visual art, translating the music of language into strokes of imagination." },
  { num: "III", title: "Lyrical Canvas",   desc: "Song and image as one. Participants interpreted musical pieces through original artworks, capturing emotion in every brushstroke." },
  { num: "IV",  title: "Inverse Rhapsody", desc: "An inversion of form and feeling — performers took well-known themes and reimagined them from the opposite perspective through spoken word." },
  { num: "V",   title: "Stage-a-Thon",     desc: "The stage as canvas. Short theatrical pieces explored the intersection of poetry, art, and performance in front of a live audience." },
  { num: "VI",  title: "Poetic Silhouette",desc: "Shadow, form, and verse. A hauntingly beautiful event where participants used silhouette and light to give body to their poetry." },
];

/* ── PKM edition data ── */
const PKM_EDITIONS: PKMEdition[] = [
  {
    year: 2025,
    playTitle: "The Mousetrap",
    paras: [
      "For PKM 2025, the Expressions Theatre Club staged a riveting adaptation of Agatha Christie's iconic murder mystery, <em>The Mousetrap</em>. Set in the snowbound halls of Monkswell Manor, the production brought Christie's world of suspense, character, and careful revelation to life with a stagecraft rarely seen at the school level.",
      "The students' powerful acting, evocative dialogues, and authentic set design transported the audience into Christie's world of suspense and mystery — keeping every spectator captivated till the very last moment. The elaborate Monkswell Manor backdrop, carefully choreographed blocking, and period-appropriate costumes marked this production as a landmark in the club's theatrical history.",
      "The performance drew praise from every dignitary present. The Chairman of DPS Society lauded the grandeur of the ceremony and the remarkable theatrical achievement. It was a night that affirmed what ETC has always believed: that theatre is not entertainment — it is revelation.",
    ],
    gallery: [
      { src: imgBirdsEye,       label: "The full stage — Monkswell Manor",      wide: true  },
      { src: imgDetectiveClock, label: "Detective and the clock",                wide: false },
      { src: imgWaitstaff,      label: "The Monkswell Manor staff",              wide: true  },
      { src: imgCastScene1,     label: "A scene at the manor",                   wide: false },
      { src: imgFullCast,       label: "Full cast on the Monkswell stage",       wide: true  },
      { src: imgBow,            label: "The final curtain call",                  wide: false },
      { src: imgUmbrella,       label: "A moment of levity",                     wide: true  },
      { src: imgDramatic,       label: "Suspense builds at the manor",           wide: false },
      { src: imgCastScene2,     label: "The investigation unfolds",              wide: false },
      { src: imgWideAudience,   label: "The audience held captive",              wide: true  },
      { src: imgThreeActors,    label: "Three suspects, one truth",              wide: false },
      { src: imgWideCast,       label: "The world of Agatha Christie",           wide: true  },
    ],
  },
  {
    year: 2024,
    playTitle: "The Mousetrap",
    paras: [
      "For PKM 2024, the Expressions Theatre Club staged an enthralling enactment of Agatha Christie's iconic murder mystery, <em>The Mousetrap</em> — the world's longest-running play — at the Art Poetica valedictory held on 8 February 2025. The performance, set against a richly detailed backdrop evoking a snowbound guesthouse, drew the audience fully into Christie's world of suspicion, deception, and revelation.",
      "The cast delivered with remarkable conviction — tense interrogations, carefully timed dramatic beats, and a climax that had the hall holding its breath. The ensemble earned a standing ovation, a rare and well-deserved tribute. Principal Mr. Anil Kumar was present throughout, and personally complimented ETC for their excellent rendition of the play, citing it as proof of the club's dedication to literary and theatrical excellence.",
      "The ceremony felicitated prize winners across Art Poetica's six events, with the Rolling Trophy being awarded to Delhi Public School, Noida. Ms. Atika Dayal, HOD English, proposed the vote of thanks — expressing gratitude to the Principal for his unwavering support and to all departments that made the ceremony a success.",
    ],
    gallery: [
      { src: img24Detective,   label: "The detective confronts a suspect",     wide: false },
      { src: img24WideStage,   label: "A scene at the guesthouse",             wide: true  },
      { src: img24Odyssey,     label: "An Odyssey of 50 Years — the backdrop", wide: false },
      { src: img24FullCast,    label: "Full cast curtain call",                 wide: true  },
      { src: img24Tense,       label: "Suspicion tightens at the manor",        wide: false },
      { src: img24Ensemble,    label: "The ensemble holds the stage",          wide: true  },
      { src: img24GunScene,    label: "The climactic gun scene",               wide: false },
      { src: img24ThreeActors, label: "Three suspects, one drawing room",      wide: false },
      { src: img24Proposal,    label: "A moment of warmth amid the tension",   wide: true  },
      { src: img24Manor,       label: "The cast at the manor",                 wide: false },
      { src: img24Finale,      label: "The umbrella finale — curtain call",    wide: true  },
      { src: img24Action,      label: "Drama at its peak",                     wide: false },
    ],
  },
  { year: 2023 },
  { year: 2022 },
];

/* ── Shared helpers ── */
function GoldRule({ dim = false }: { dim?: boolean }) {
  return (
    <div className="h-px w-full" style={{
      background: `linear-gradient(to right, transparent, rgba(200,155,60,${dim ? 0.18 : 0.38}) 25%, rgba(200,155,60,${dim ? 0.18 : 0.38}) 75%, transparent)`
    }} />
  );
}

/* ── Gallery slot ── */
function GallerySlot({ src, label, idx, onClick }: { src: string; label: string; idx: number; onClick: () => void }) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: idx * 0.04 }}
      className="group relative cursor-pointer overflow-hidden"
      style={{ border: "1px solid rgba(200,155,60,0.14)", aspectRatio: "1 / 1" }}
    >
      <img src={src} alt={label} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,2,2,0.35) 0%, transparent 50%)" }} />
      {["top-3 left-3 border-t border-l", "top-3 right-3 border-t border-r", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((c, i) => (
        <div key={i} className={`absolute h-5 w-5 ${c} transition-colors duration-400`} style={{ borderColor: "rgba(200,155,60,0.4)" }} />
      ))}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "rgba(5,2,2,0.6)", border: "1px solid rgba(200,155,60,0.5)" }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2h4M2 2v4M14 2h-4M14 2v4M2 14h4M2 14v-4M14 14h-4M14 14v-4" stroke="rgba(200,155,60,0.9)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Lightbox arrow ── */
function LightboxArrow({ direction, onClick }: { direction: "prev" | "next"; onClick: (e: React.MouseEvent) => void }) {
  const [hovered, setHovered] = useState(false);
  const isPrev = direction === "prev";
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`absolute z-10 ${isPrev ? "left-4 sm:left-8" : "right-4 sm:right-8"} top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center`}
      style={{
        border: `1px solid rgba(200,155,60,${hovered ? 0.7 : 0.3})`,
        background: hovered ? "rgba(200,155,60,0.18)" : "transparent",
        boxShadow: hovered ? "0 0 20px rgba(200,155,60,0.3)" : "none",
        transition: "border-color 0.25s, background 0.25s, box-shadow 0.25s",
      }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d={isPrev ? "M11 3L5 9L11 15" : "M7 3L13 9L7 15"}
          stroke={hovered ? "rgba(200,155,60,1)" : "rgba(200,155,60,0.45)"}
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          style={{ transition: "stroke 0.25s" }} />
      </svg>
    </button>
  );
}

/* ── Close button ── */
function CloseButton({ onClose }: { onClose: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={e => { e.stopPropagation(); onClose(); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="mb-4 flex h-9 w-9 items-center justify-center self-center"
      style={{
        border: `1px solid rgba(200,155,60,${hovered ? 0.7 : 0.3})`,
        background: hovered ? "rgba(200,155,60,0.14)" : "transparent",
        boxShadow: hovered ? "0 0 14px rgba(200,155,60,0.3)" : "none",
        color: hovered ? "rgba(200,155,60,1)" : "rgba(243,230,208,0.45)",
        transition: "all 0.2s",
        fontFamily: "var(--font-display)",
        fontSize: "0.85rem",
      }}
    >✕</button>
  );
}

/* ── Gallery lightbox ── */
function GalleryLightbox({ items, startIdx, onClose }: { items: GalleryItem[]; startIdx: number; onClose: () => void }) {
  const [idx, setIdx] = useState(startIdx);
  const total = items.length;
  const prev = () => setIdx(i => (i - 1 + total) % total);
  const next = () => setIdx(i => (i + 1) % total);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(3,1,1,0.95)", backdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      <p className="absolute top-7 left-1/2 -translate-x-1/2 text-[0.5rem] tracking-[0.5em] text-[color:var(--color-ivory)]/30 z-10"
        style={{ fontFamily: "var(--font-display)" }}>{idx + 1} — {total}</p>
      <LightboxArrow direction="prev" onClick={e => { e.stopPropagation(); prev(); }} />
      <LightboxArrow direction="next" onClick={e => { e.stopPropagation(); next(); }} />
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center px-16 sm:px-24"
          onClick={e => e.stopPropagation()}
        >
          <CloseButton onClose={onClose} />
          <img src={items[idx].src} alt={items[idx].label}
            className="max-h-[75vh] max-w-full object-contain"
            style={{ border: "1px solid rgba(200,155,60,0.2)", boxShadow: "0 0 80px rgba(0,0,0,0.8)" }}
          />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

/* ── Event card (Art Poetica) ── */
function EventCard({ ev, idx, inView }: { ev: typeof AP_EVENTS[0]; idx: number; inView: boolean }) {
  return (
    <motion.div
      custom={idx * 0.06} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
      className="group relative flex flex-col gap-3 p-5 transition-all duration-500 hover:bg-[color:var(--color-gold)]/[0.03]"
      style={{ border: "1px solid rgba(200,155,60,0.1)" }}
    >
      <div className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[color:var(--color-gold)]/25 transition-colors duration-500 group-hover:border-[color:var(--color-gold)]/60" />
      <div className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-[color:var(--color-gold)]/25 transition-colors duration-500 group-hover:border-[color:var(--color-gold)]/60" />
      <div className="flex items-center gap-3">
        <span className="text-[0.5rem] tracking-[0.45em] text-[color:var(--color-gold)]/50" style={{ fontFamily: "var(--font-display)" }}>{ev.num}</span>
        <div className="h-px flex-1" style={{ background: "rgba(200,155,60,0.12)" }} />
      </div>
      <h4 className="text-[clamp(0.85rem,1.3vw,1rem)] font-semibold tracking-[0.06em] text-[color:var(--color-ivory)]" style={{ fontFamily: "var(--font-display)" }}>{ev.title}</h4>
      <p className="text-[clamp(0.75rem,1vw,0.85rem)] leading-[1.85] text-[color:var(--color-ivory)]/42" style={{ fontFamily: "var(--font-serif)" }}>{ev.desc}</p>
    </motion.div>
  );
}

/* ── PKM accordion entry ── */
function PKMAccordionEntry({ edition, isOpen, onToggle }: { edition: PKMEdition; isOpen: boolean; onToggle: () => void }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const hasContent = !!(edition.playTitle || edition.paras?.length);
  const gallery = edition.gallery ?? [];

  return (
    <div className="relative" style={{ borderBottom: "1px solid rgba(200,155,60,0.1)" }}>
      {/* lightbox portal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <GalleryLightbox items={gallery} startIdx={lightboxIdx} onClose={() => setLightboxIdx(null)} />
        )}
      </AnimatePresence>
      {/* timeline dot */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[calc(2rem+0.5px)] hidden md:flex flex-col items-center" style={{ pointerEvents: "none" }}>
        <div className="h-2.5 w-2.5 rounded-full transition-all duration-400" style={{
          background: isOpen ? "rgba(200,155,60,0.9)" : "rgba(200,155,60,0.2)",
          boxShadow: isOpen ? "0 0 10px rgba(200,155,60,0.5)" : "none",
          border: "1px solid rgba(200,155,60,0.5)",
        }} />
      </div>
      {/* Row (clickable) */}
      <button onClick={onToggle} className="group flex w-full items-center justify-between px-0 py-6 text-left transition-all duration-300">
        <div className="flex items-baseline gap-6">
          <span className="transition-all duration-400" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem,5vw,3.4rem)",
            fontWeight: 600,
            letterSpacing: "-0.01em",
            color: isOpen ? "rgba(200,155,60,1)" : "rgba(243,230,208,0.18)",
            textShadow: isOpen ? "0 0 40px rgba(200,155,60,0.2)" : "none",
          }}>{edition.year}</span>
          <div className="flex flex-col gap-0.5">
            <span className="text-[0.55rem] tracking-[0.5em] text-[color:var(--color-gold)]/40" style={{ fontFamily: "var(--font-display)" }}>
              DR. PREM KIRPAL MEMORIAL
            </span>
            {edition.playTitle ? (
              <span className="text-[clamp(0.85rem,1.4vw,1.05rem)] italic text-[color:var(--color-ivory)]/55" style={{ fontFamily: "var(--font-serif)" }}>
                {edition.playTitle}
              </span>
            ) : (
              <span className="text-[0.7rem] tracking-[0.2em] text-[color:var(--color-ivory)]/18" style={{ fontFamily: "var(--font-display)" }}>
                DETAILS COMING SOON
              </span>
            )}
          </div>
        </div>
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center transition-all duration-300" style={{
          border: `1px solid rgba(200,155,60,${isOpen ? 0.6 : 0.2})`,
          background: isOpen ? "rgba(200,155,60,0.08)" : "transparent",
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
            style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.35s ease" }}>
            <path d="M6 1V11M1 6H11" stroke={isOpen ? "rgba(200,155,60,0.9)" : "rgba(200,155,60,0.4)"} strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      </button>
      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="pb-14">
              {hasContent ? (
                <>
                  {/* Paragraphs */}
                  {edition.paras && (
                    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 mb-14">
                      <div className="flex flex-col gap-6">
                        {edition.paras.slice(0, 2).map((p, i) => (
                          <motion.p key={i}
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                            className="text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.95] text-[color:var(--color-ivory)]/55"
                            style={{ fontFamily: "var(--font-serif)" }}
                            dangerouslySetInnerHTML={{ __html: p }}
                          />
                        ))}
                      </div>
                      {edition.paras[2] && (
                        <motion.p
                          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
                          className="text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.95] text-[color:var(--color-ivory)]/55"
                          style={{ fontFamily: "var(--font-serif)" }}
                          dangerouslySetInnerHTML={{ __html: edition.paras[2] }}
                        />
                      )}
                    </div>
                  )}

                  {/* Gallery */}
                  {gallery.length > 0 && (
                    <>
                      <GoldRule dim />
                      <div className="mt-10 mb-6">
                        <p className="mb-2 text-[0.6rem] tracking-[0.6em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>IN FRAMES</p>
                        <h4 className="text-[clamp(1.1rem,2vw,1.6rem)] font-medium tracking-[0.06em] text-[color:var(--color-ivory)]" style={{ fontFamily: "var(--font-display)" }}>
                          Gallery <span className="text-[color:var(--color-gold-soft)]/55">— PKM {edition.year}</span>
                        </h4>
                        <p className="mt-2 max-w-lg text-[clamp(0.8rem,1.1vw,0.9rem)] leading-[1.9] text-[color:var(--color-ivory)]/32" style={{ fontFamily: "var(--font-serif)" }}>
                          Moments from the stage, the wings, and the world of Monkswell Manor.
                        </p>
                      </div>
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
                        {gallery.map((item, i) => (
                          <GallerySlot key={i} src={item.src} label={item.label} idx={i} onClick={() => setLightboxIdx(i)} />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                /* Coming soon */
                (<div className="relative overflow-hidden flex flex-col items-center justify-center py-14 text-center" style={{ border: "1px solid rgba(200,155,60,0.07)" }}>
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-full" style={{ background: "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(200,155,60,0.05) 0%, transparent 70%)" }} />
                  <div className="h-px w-10 mb-5" style={{ background: "rgba(200,155,60,0.3)" }} />
                  <p className="text-[clamp(1.1rem,2.5vw,1.5rem)] italic text-[color:var(--color-ivory)]/20" style={{ fontFamily: "var(--font-serif)" }}>
                    The curtain is yet to rise<br />on this edition.
                  </p>
                  <p className="mt-3 text-[0.7rem] tracking-[0.3em] text-[color:var(--color-ivory)]/15" style={{ fontFamily: "var(--font-display)" }}>CONTENT COMING SOON</p>
                  <div className="h-px w-10 mt-5" style={{ background: "rgba(200,155,60,0.3)" }} />
                </div>)
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Grand PKM Hero ── */
function PKMHero() {
  const vp = { once: true, amount: 0.25 } as const;
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      {/* Background photo — visible but controlled */}
      <div className="pointer-events-none absolute inset-0">
        <img src={imgBirdsEye} alt="" className="h-full w-full object-cover object-center" style={{ opacity: 0.55 }} />
        <div className="absolute inset-0" style={{ background: "rgba(5,2,2,0.50)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(5,2,2,0.4) 0%, transparent 25%, transparent 75%, rgba(5,2,2,0.7) 100%)" }} />
      </div>
      {/* Atmospheric crimson glow */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 30%, rgba(92,0,19,0.28) 0%, transparent 65%)" }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2" style={{ background: "radial-gradient(ellipse 90% 50% at 50% 100%, rgba(200,155,60,0.07) 0%, transparent 70%)" }} />
      {/* Vertical stage lines */}
      {["-28%", "-14%", "14%", "28%"].map((x, i) => (
        <motion.div key={i}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={vp}
          transition={{ duration: 1.2, delay: i * 0.05 }}
          className="pointer-events-none absolute inset-y-0"
          style={{ left: `calc(50% + ${x})`, width: "1px", background: "linear-gradient(to bottom, transparent, rgba(200,155,60,0.14) 20%, rgba(200,155,60,0.14) 80%, transparent)" }}
        />
      ))}
      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 flex items-center gap-4">
        <div className="h-px w-12" style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.8))" }} />
        <p className="text-[0.6rem] tracking-[0.6em] text-[color:var(--color-gold)] opacity-[0.99]" style={{ fontFamily: "var(--font-display)" }}>DPS R.K. PURAM</p>
        <div className="h-px w-12" style={{ background: "linear-gradient(to left, transparent, rgba(200,155,60,0.8))" }} />
      </motion.div>
      {/* Main title block */}
      <motion.div
        initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}>
        <p className="mb-3 text-[clamp(0.65rem,1vw,0.75rem)] tracking-[0.8em] text-[color:var(--color-gold-soft)] opacity-[0.99]" style={{ fontFamily: "var(--font-display)" }}>
          EXPRESSIONS THEATRE CLUB PRESENTS
        </p>
        <p className="mb-1 text-[clamp(0.7rem,1.4vw,0.9rem)] tracking-[0.35em] text-[color:var(--color-gold)] opacity-[0.99]" style={{ fontFamily: "var(--font-display)" }}>
          PKM
        </p>
        <h2
          className="text-[clamp(3rem,8vw,7rem)] font-bold leading-none tracking-[0.06em] text-white bg-[#00000000] opacity-[0.99]"
          style={{ fontFamily: "var(--font-display)", textShadow: "0 0 60px rgba(200,155,60,0.4), 0 2px 20px rgba(0,0,0,0.9)" }}
        >
          Dr. Prem Kirpal Memorial
        </h2>
        <p className="mt-4 text-[clamp(0.75rem,1.6vw,1rem)] tracking-[0.55em] text-[color:var(--color-gold)] opacity-[0.99]" style={{ fontFamily: "var(--font-display)" }}>
          ART POETICA · VALEDICTORY CEREMONY
        </p>
      </motion.div>
      {/* Rule */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={vp}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
        className="my-10 h-px w-32 origin-center"
        style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.9) 30%, rgba(200,155,60,0.9) 70%, transparent)" }}
      />
      {/* Pull quote */}
      <motion.blockquote
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
        className="max-w-2xl">
        <p className="text-[clamp(1.05rem,2vw,1.35rem)] italic leading-[1.7] text-white opacity-[0.99]" style={{ fontFamily: "var(--font-serif)" }}>
          "The students' powerful acting, evocative dialogues, and authentic stagecraft<br className="hidden sm:block" />
          transported the audience into Christie's world of suspense and mystery."
        </p>
      </motion.blockquote>
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.26 }}
        className="mt-14 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
        {[["30+", "Schools"], ["6", "Events"], ["1,000+", "Attendees"]].map(([val, label]) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <span className="text-[clamp(1.8rem,4vw,2.8rem)] font-semibold text-[color:var(--color-gold)] opacity-[0.99]" style={{ fontFamily: "var(--font-display)" }}>{val}</span>
            <span className="text-[0.55rem] tracking-[0.45em] text-white/80 opacity-[0.99]" style={{ fontFamily: "var(--font-display)" }}>{label.toUpperCase()}</span>
          </div>
        ))}
      </motion.div>
      {/* Bottom fade out */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36" style={{ background: "linear-gradient(to bottom, transparent, rgba(5,2,2,0.95))" }} />
    </div>
  );
}

/* ── Main export ── */
export default function PKM() {
  const heroRef      = useRef<HTMLDivElement>(null);
  const aboutRef     = useRef<HTMLDivElement>(null);
  const eventsRef    = useRef<HTMLDivElement>(null);
  const timelineRef  = useRef<HTMLDivElement>(null);

  const heroInView     = useInView(heroRef,     { once: true, margin: "-60px" });
  const aboutInView    = useInView(aboutRef,    { once: true, margin: "-60px" });
  const eventsInView   = useInView(eventsRef,   { once: true, margin: "-60px" });
  const timelineInView = useInView(timelineRef, { once: true, margin: "-60px" });

  const [openYear, setOpenYear] = useState<number | null>(null);
  function toggleYear(year: number) { setOpenYear(prev => prev === year ? null : year); }

  return (
    <section id="pkm" className="relative w-full overflow-hidden" style={{ background: "#050202" }}>

      {/* Top border line */}
      <motion.div initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={lineReveal}
        className="absolute inset-x-0 top-0 h-px origin-left"
        style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.55) 30%, rgba(200,155,60,0.55) 70%, transparent)" }}
      />

      {/* ── GRAND HERO ── */}
      <div ref={heroRef}>
        <PKMHero />
      </div>

      {/* ── ABOUT STRIP ── */}
      <div ref={aboutRef} className="mx-auto max-w-7xl px-6 pb-20 lg:px-16">
        <GoldRule />
        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate={aboutInView ? "visible" : "hidden"}>
            <p className="mb-5 text-[0.65rem] tracking-[0.6em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>WHAT IS PKM?</p>
            <p className="text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.95] text-[color:var(--color-ivory)]/58" style={{ fontFamily: "var(--font-serif)" }}>
              The Dr. Prem Kirpal Memorial is the valedictory play of Art Poetica — DPS R.K. Puram's annual inter-school festival of poetry and art. Named in honour of Dr. Prem Kirpal, the ceremony is the crowning moment of the festival: a full theatrical production staged exclusively by the Expressions Theatre Club, performed for an audience of competing schools, judges, and guests.
            </p>
          </motion.div>
          <motion.div custom={0.1} variants={fadeUp} initial="hidden" animate={aboutInView ? "visible" : "hidden"} className="lg:pt-9">
            <p className="text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.95] text-[color:var(--color-ivory)]/58" style={{ fontFamily: "var(--font-serif)" }}>
              Each year, ETC chooses a play — original or adapted — that speaks to the spirit of the festival. The PKM performance is not a competition but a gift: a moment where the club steps away from its organisational role and steps onto the stage purely as artists. It is among the most cherished traditions of the Expressions Theatre Club.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── ART POETICA EVENTS ── */}
      <div ref={eventsRef} className="mx-auto max-w-7xl px-6 pb-24 lg:px-16">
        <GoldRule />
        <div className="mt-14 mb-10">
          <motion.p custom={0} variants={fadeUp} initial="hidden" animate={eventsInView ? "visible" : "hidden"}
            className="mb-3 text-[0.6rem] tracking-[0.6em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>
            THE FESTIVAL
          </motion.p>
          <motion.h3 custom={0.07} variants={fadeUp} initial="hidden" animate={eventsInView ? "visible" : "hidden"}
            className="text-[clamp(1.5rem,3.5vw,2.5rem)] font-medium tracking-[0.06em] text-[color:var(--color-ivory)]" style={{ fontFamily: "var(--font-display)" }}>
            Art Poetica
            <span className="text-[color:var(--color-gold-soft)]/55"> — 6 Events. One Voice.</span>
          </motion.h3>
          <motion.p custom={0.13} variants={fadeUp} initial="hidden" animate={eventsInView ? "visible" : "hidden"}
            className="mt-3 max-w-xl text-[clamp(0.85rem,1.2vw,0.95rem)] leading-[1.9] text-[color:var(--color-ivory)]/38" style={{ fontFamily: "var(--font-serif)" }}>
            Art Poetica brings together 30+ schools in a celebration of the spoken and visual word — where poetry, art, and performance converge across six distinctive events.
          </motion.p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AP_EVENTS.map((ev, i) => <EventCard key={ev.num} ev={ev} idx={i} inView={eventsInView} />)}
        </div>
      </div>

      {/* ── PKM YEAR-BY-YEAR ── */}
      <div ref={timelineRef} className="mx-auto max-w-7xl px-6 pb-28 lg:px-16">
        <GoldRule />
        <div className="mt-14 mb-4">
          <motion.p custom={0} variants={fadeUp} initial="hidden" animate={timelineInView ? "visible" : "hidden"}
            className="mb-3 text-[0.6rem] tracking-[0.6em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>
            THE CEREMONIES
          </motion.p>
          <motion.h3 custom={0.07} variants={fadeUp} initial="hidden" animate={timelineInView ? "visible" : "hidden"}
            className="text-[clamp(1.5rem,3.5vw,2.5rem)] font-medium tracking-[0.06em] text-[color:var(--color-ivory)]" style={{ fontFamily: "var(--font-display)" }}>
            PKM Through the Years
          </motion.h3>
          <motion.p custom={0.13} variants={fadeUp} initial="hidden" animate={timelineInView ? "visible" : "hidden"}
            className="mt-3 max-w-lg text-[clamp(0.85rem,1.2vw,0.95rem)] leading-[1.9] text-[color:var(--color-ivory)]/38" style={{ fontFamily: "var(--font-serif)" }}>
            Each edition, ETC takes the stage for one final act. Explore the plays that closed each Art Poetica.
          </motion.p>
        </div>

        <motion.div custom={0.18} variants={fadeUp} initial="hidden" animate={timelineInView ? "visible" : "hidden"}
          className="relative mt-10 md:ml-8">
          <div className="absolute left-0 top-0 bottom-0 hidden md:block" style={{
            width: "1px",
            background: "linear-gradient(to bottom, rgba(200,155,60,0.25), rgba(200,155,60,0.08) 80%, transparent)",
            marginLeft: "-2rem",
          }} />
          <div className="flex flex-col">
            {PKM_EDITIONS.map((edition) => (
              <PKMAccordionEntry
                key={edition.year}
                edition={edition}
                isOpen={openYear === edition.year}
                onToggle={() => toggleYear(edition.year)}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div className="h-px w-full" style={{
        background: "linear-gradient(to right, transparent, rgba(200,155,60,0.18) 30%, rgba(200,155,60,0.18) 70%, transparent)"
      }} />
    </section>
  );
}
