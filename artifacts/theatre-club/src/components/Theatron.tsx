import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence, type Variants } from "framer-motion";
import TheatronEditions from "@/components/TheatronEditions";

/* ── Animation variants ── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (d: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: d },
  }),
};
const lineReveal: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] } },
};

/* ── Event data ── */
type TheatronEvent = {
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  participants: string;
  time: string;
  venue: string;
  language: string;
  offsite?: boolean;
  formatNotes: string[];
  criteria: string[];
};

const EVENTS: TheatronEvent[] = [
  {
    num: "I",
    title: "Nukkad ki Goonj",
    subtitle: "Street Play",
    desc: "Raw voices, real streets. Groups use theatre as a weapon of social commentary, performing in the open-air tradition of nukkad natak.",
    participants: "8–10",
    time: "7 minutes",
    venue: "OAT",
    language: "Hindi / Bilingual",
    formatNotes: [
      "Basic street play props (lathi, gulaal) or Indian musical instruments (dhol, harmonium, dafli) are permitted.",
      "Dress code: white kurta, blue/black jeans (non-ripped), colourful dupattas.",
      "Acts should highlight a social issue with conviction and creativity.",
    ],
    criteria: ["Content & Creativity", "Voice Modulation & Dialogue Delivery", "Body Language & Expressions", "Topic Interpretation & Presentation", "Acting & Jingles"],
  },
  {
    num: "II",
    title: "Stage-a-Thon",
    subtitle: "Stage Play",
    desc: "Original five-minute stage plays performed by teams of 4–5 in front of a live audience. Stagecraft, script, and spontaneity in equal measure.",
    participants: "4–5",
    time: "5 minutes",
    venue: "AVH",
    language: "Hindi / English",
    formatNotes: [
      "Props and costumes are allowed. The school provides 3 tables and 3 chairs.",
      "Lights are at 50% brightness — no blackout or spotlight available.",
      "All soundtracks must be submitted on a pen drive in .mp3 format.",
      "The play must be entirely original. Plagiarism or adaptation will lead to disqualification.",
    ],
    criteria: ["Topic Interpretation & Execution", "Voice Modulation & Dialogue Delivery", "Creativity, Innovation & Originality", "Premise & Plot", "Costume & Props", "Expression & Body Language"],
  },
  {
    num: "III",
    title: "Ads Act",
    subtitle: "Advertisement Enactment",
    desc: "Teams pitch and perform a fictional product — wit, charm, and showmanship judged in equal measure. Think teleport telephones and brainwashing perfumes.",
    participants: "3–4",
    time: "3 minutes",
    venue: "Blossoms Block Seminar Room",
    language: "English / Hindi / Bilingual",
    formatNotes: [
      "Props and costumes are allowed. Participants must wear appropriate costumes.",
      "The pitch must sell the product clearly — creativity in both content and delivery is key.",
    ],
    criteria: ["Content & Presentation", "Expressions & Body Language", "Creativity & Innovation", "Voice Modulation & Dialogue Delivery", "Product Description & USPs"],
  },
  {
    num: "IV",
    title: "Thespian Coliseum",
    subtitle: "Shakespearean Monologue",
    desc: "A tribute to the Bard. Solo performers deliver a 2–3 minute monologue or soliloquy from a chosen Shakespearean work, in full character.",
    participants: "1",
    time: "2–3 minutes",
    venue: "F Block Classrooms",
    language: "English",
    formatNotes: [
      "Participants may use innovative hand-held props: daggers, maces, manuscripts, renaissance hats.",
      "Costumes must be suitable for the act and the era.",
      "The monologue must be chosen from Shakespeare's works — any one character from the provided play list.",
    ],
    criteria: ["Costumes & Props", "Body Language & Expression", "Characterisation & Creativity", "Delivery & Diction", "Execution & Presentation"],
  },
  {
    num: "V",
    title: "Play-o-Poem",
    subtitle: "Poem Enactment",
    desc: "A poem — original or adapted — is recited aloud while two performers bring it to life through movement and drama. The verse and the body speak together.",
    participants: "2 actors + 1 reciter + 1 optional instrumentalist",
    time: "2–3 minutes",
    venue: "F Block Classrooms",
    language: "English / Hindi / Bilingual",
    formatNotes: [
      "The reciter may also participate in the enactment.",
      "Props and costumes are allowed. The school provides 3 chairs and 3 tables.",
      "No light or sound system is provided for this event.",
      "The poem may be original or adapted.",
    ],
    criteria: ["Voice Modulation & Delivery", "Body Language & Expression", "Recitation & Impact", "Creativity & Innovation", "Execution & Presentation"],
  },
  {
    num: "VI",
    title: "Lights, Camera, Action!",
    subtitle: "Short Film",
    desc: "An off-site short film contest. Teams craft a cinematic story in 4 minutes, submitted online and judged on everything from acting to editing.",
    participants: "4–5",
    time: "4 minutes",
    venue: "Off-site (Online Submission)",
    language: "Hindi / English / Bilingual",
    offsite: true,
    formatNotes: [
      "Films must be submitted in 16:9 widescreen format. Opening/end credits must be within the 4-minute bracket.",
      "No copyrighted soundtracks — original scores only.",
      "The plot must depict the protagonist's experience of one of the given idioms.",
      "Any video editing software may be used. No obscene or plagiarised content.",
    ],
    criteria: ["Cinematography & Direction", "Creativity & Innovation", "Content & Presentation", "Characterisation & On-Screen Acting", "Editing & Sound Design"],
  },
  {
    num: "VII",
    title: "Mūkābhinay",
    subtitle: "Mime Act",
    desc: "Painted faces, expressive silence. An entire narrative told through nothing but movement, expression, and body language — not a word spoken.",
    participants: "4–5",
    time: "3 minutes",
    venue: "F Block Classrooms",
    language: "No dialogue — gestures and expressions only",
    formatNotes: [
      "Maximum 2 handheld props. Participants must wear all-black costumes including black socks.",
      "Face paint required: white, black, and red. Face paint is not provided by the school.",
      "Only instrumental music or sound effects allowed — via pen drive in .mp3 format.",
    ],
    criteria: ["Content & Creativity", "Body Language & Expression", "Storyline & Plot", "Projection & Association", "Execution & Impact"],
  },
  {
    num: "VIII",
    title: "Stand-Up Comedy",
    subtitle: "Live Comedy",
    desc: "Three minutes of wit, timing, and truth. Solo comedians deliver an entirely original set — bilingual is welcome, plagiarism is not.",
    participants: "1",
    time: "3 minutes",
    venue: "F Block Classrooms",
    language: "Hindi / English / Bilingual",
    formatNotes: [
      "Props are NOT allowed. Dress code: plain solid-coloured shirt and blue/black jeans (non-ripped).",
      "Content must be entirely original — resonance with online references leads to immediate disqualification.",
      "No obscene, derogatory, or politically/religiously insensitive content permitted.",
    ],
    criteria: ["Content & Creativity", "Impact & Originality", "Projection & Execution", "Fluency & Expression", "Sense of Humor & Use of Wit"],
  },
  {
    num: "IX",
    title: "Dance Drama",
    subtitle: "Movement & Narrative",
    desc: "Pairs weave a story through the language of dance — Indian or western — blending rhythm and drama into a single, cohesive act.",
    participants: "2",
    time: "3 minutes",
    venue: "Blossoms Block Studio",
    language: "No narration — soundtrack only",
    formatNotes: [
      "Props and costumes are allowed; avoid fragile items (pots, glasses). No light system provided.",
      "Audio must be a soundtrack — no narration or voiceover. Via pen drive in .mp3 format.",
      "Participants must submit a synopsis of their act (75–100 words) to the judges before performing.",
      "The act should be an equal blend of dance form (Indian or western) and dramatic storytelling.",
    ],
    criteria: ["Expression & Body Language", "Choreography & Execution", "Rhythm & Flow", "Content, Projection & Relevance to Topic", "Creativity & Innovation"],
  },
  {
    num: "X",
    title: "Res Ipsa Loquitur",
    subtitle: "Courtroom Drama",
    desc: "The facts speak for themselves. Teams of 5–6 argue an original court case to its conclusion, judged on legal conduct, argument, and dramatic intensity.",
    participants: "5–6",
    time: "6–7 minutes",
    venue: "E Block Classrooms",
    language: "English / Hindi / Bilingual",
    formatNotes: [
      "Props and costumes are allowed. Basic courtroom setting (witness box, lawyer and judge's tables, chairs) is provided.",
      "No light or sound system for this event.",
      "Court cases must be entirely original — not derived from any source.",
      "Costumes must reflect courtroom conduct. The case must reach an appropriate conclusion.",
    ],
    criteria: ["Correct Legal Language & Court Conduct", "Originality of Court Case & Innovation", "Strength of Argument & Dialogue Delivery", "Stage Presence & Execution", "Expressions & Body Language"],
  },
  {
    num: "XI",
    title: "Bolt from the Blue",
    subtitle: "Surprise Event",
    desc: "The prompt is unknown until the moment it begins. Pairs think on their feet and perform — raw, unscripted, and entirely spontaneous.",
    participants: "2",
    time: "3 minutes",
    venue: "F Block Classrooms",
    language: "English / Hindi / Bilingual",
    formatNotes: [
      "Dress code: plain shirt and blue/black jeans (non-ripped).",
      "No technology permitted during the event in any form.",
      "No details about the event format are revealed before it begins — spontaneity is the entire premise.",
    ],
    criteria: ["Ideation & Innovation", "Expressions & Body Language", "Voice Modulation", "Coordination", "Execution"],
  },
  {
    num: "XII",
    title: "Mimicry",
    subtitle: "Imitation & Wit",
    desc: "An off-site video submission of spot-on impressions. Participants choose any famous personality and bring them to life — timing, accuracy, and wit are everything.",
    participants: "1",
    time: "2–3 minutes",
    venue: "Off-site (Online Submission)",
    language: "Hindi / English / Bilingual",
    offsite: true,
    formatNotes: [
      "Props are allowed. Videos must be in 16:9 widescreen format. No soundtrack — performance only.",
      "Opening/end credits must be included within the 2–3 minute bracket.",
      "Any famous personality or public figure may be chosen. No obscene, derogatory, or politically/religiously insensitive content.",
    ],
    criteria: ["Originality & Accuracy", "Voice Modulation & Dialogue Delivery (including accents)", "Content & Presentation", "Characterisation & Imitation", "Expression & Body Language"],
  },
];

/* ── Helpers ── */
function GoldRule() {
  return (
    <div className="h-px w-full" style={{
      background: "linear-gradient(to right, transparent, rgba(200,155,60,0.4) 25%, rgba(200,155,60,0.4) 75%, transparent)"
    }} />
  );
}

/* ── Event detail modal ── */
function EventModal({ ev, onClose }: { ev: TheatronEvent; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      style={{ background: "rgba(3,1,1,0.92)", backdropFilter: "blur(12px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto"
        style={{ background: "#0b0606", border: "1px solid rgba(200,155,60,0.22)", boxShadow: "0 0 80px rgba(0,0,0,0.9), 0 0 40px rgba(200,155,60,0.06)" }}
        onClick={e => e.stopPropagation()}
      >
        {/* Corner accents */}
        {["top-0 left-0 border-t border-l","top-0 right-0 border-t border-r","bottom-0 left-0 border-b border-l","bottom-0 right-0 border-b border-r"].map((c,i) => (
          <div key={i} className={`absolute h-8 w-8 ${c}`} style={{ borderColor: "rgba(200,155,60,0.4)" }} />
        ))}

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center transition-colors duration-200"
          style={{ border: "1px solid rgba(200,155,60,0.3)", color: "rgba(200,155,60,0.6)", fontFamily: "var(--font-display)", fontSize: "0.8rem" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,155,60,0.7)"; (e.currentTarget as HTMLElement).style.color = "rgba(200,155,60,1)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,155,60,0.3)"; (e.currentTarget as HTMLElement).style.color = "rgba(200,155,60,0.6)"; }}
        >✕</button>

        <div className="p-8 sm:p-10">
          {/* Header */}
          <p className="mb-3 text-[0.6rem] tracking-[0.6em] text-[color:var(--color-gold)]/60" style={{ fontFamily: "var(--font-display)" }}>
            EVENT {ev.num}
          </p>
          <h2 className="text-[clamp(1.6rem,4vw,2.4rem)] font-bold leading-none tracking-[0.05em] text-[color:var(--color-ivory)]" style={{ fontFamily: "var(--font-display)" }}>
            {ev.title}
          </h2>
          <p className="mt-1.5 text-[0.65rem] tracking-[0.45em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>
            {ev.subtitle.toUpperCase()}
          </p>

          {/* Meta pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { icon: "◎", label: ev.participants + " participants" },
              { icon: "◷", label: ev.time },
              { icon: "⌖", label: ev.venue },
              { icon: "◈", label: ev.language },
              ...(ev.offsite ? [{ icon: "↗", label: "Off-site / Online" }] : [{ icon: "◉", label: "On-site" }]),
            ].map(({ icon, label }) => (
              <span key={label} className="flex items-center gap-1.5 px-3 py-1.5 text-[0.65rem] tracking-[0.08em]"
                style={{ border: "1px solid rgba(200,155,60,0.18)", color: "rgba(243,230,208,0.65)", fontFamily: "var(--font-display)", background: "rgba(200,155,60,0.04)" }}>
                <span className="text-[color:var(--color-gold)]/70">{icon}</span>
                {label}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="my-7 h-px w-full" style={{ background: "linear-gradient(to right, rgba(200,155,60,0.25), rgba(200,155,60,0.08) 80%, transparent)" }} />

          {/* Description */}
          <p className="mb-7 text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.9] text-[color:var(--color-ivory)]/70" style={{ fontFamily: "var(--font-serif)" }}>
            {ev.desc}
          </p>

          <div className="grid gap-8 sm:grid-cols-2">
            {/* Format notes */}
            <div>
              <p className="mb-4 text-[0.6rem] tracking-[0.5em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>FORMAT &amp; RULES</p>
              <ul className="flex flex-col gap-3">
                {ev.formatNotes.map((note, i) => (
                  <li key={i} className="flex gap-3 text-[clamp(0.8rem,1.1vw,0.9rem)] leading-[1.75] text-[color:var(--color-ivory)]/58" style={{ fontFamily: "var(--font-serif)" }}>
                    <span className="mt-[0.3em] h-1 w-1 flex-shrink-0 rounded-full" style={{ background: "rgba(200,155,60,0.6)" }} />
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            {/* Judging criteria */}
            <div>
              <p className="mb-4 text-[0.6rem] tracking-[0.5em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>JUDGING CRITERIA</p>
              <ol className="flex flex-col gap-2.5">
                {ev.criteria.map((c, i) => (
                  <li key={i} className="flex items-baseline gap-3">
                    <span className="text-[0.55rem] tracking-[0.15em] text-[color:var(--color-gold)]/50 tabular-nums" style={{ fontFamily: "var(--font-display)", minWidth: "1.2rem" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[clamp(0.8rem,1.1vw,0.9rem)] leading-[1.6] text-[color:var(--color-ivory)]/65" style={{ fontFamily: "var(--font-serif)" }}>{c}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Event card (clickable) ── */
function EventCard({ ev, idx, inView, onClick }: { ev: TheatronEvent; idx: number; inView: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      custom={idx * 0.04}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="group relative flex w-full cursor-pointer flex-col gap-3 border border-[color:var(--color-gold)]/10 p-6 text-left transition-all duration-500 hover:border-[color:var(--color-gold)]/40 hover:bg-[color:var(--color-gold)]/[0.04]"
      style={{ background: "transparent" }}
    >
      <div className="absolute left-0 top-0 h-6 w-6 border-l border-t border-[color:var(--color-gold)]/30 transition-all duration-500 group-hover:border-[color:var(--color-gold)]/80 group-hover:h-8 group-hover:w-8" />
      <div className="absolute right-0 bottom-0 h-6 w-6 border-r border-b border-[color:var(--color-gold)]/30 transition-all duration-500 group-hover:border-[color:var(--color-gold)]/80 group-hover:h-8 group-hover:w-8" />

      <p className="text-[0.65rem] tracking-[0.5em] text-[color:var(--color-gold)]/50" style={{ fontFamily: "var(--font-display)" }}>EVENT {ev.num}</p>
      <div>
        <h3 className="text-[clamp(0.9rem,1.4vw,1.05rem)] font-semibold leading-snug tracking-[0.06em] text-[color:var(--color-ivory)] transition-colors duration-300 group-hover:text-[color:var(--color-gold-soft)]" style={{ fontFamily: "var(--font-display)" }}>
          {ev.title}
        </h3>
        <p className="mt-0.5 text-[0.6rem] tracking-[0.4em] text-[color:var(--color-gold-soft)]/50" style={{ fontFamily: "var(--font-display)" }}>{ev.subtitle.toUpperCase()}</p>
      </div>
      <p className="flex-1 text-[clamp(0.78rem,1.1vw,0.88rem)] leading-[1.85] text-[color:var(--color-ivory)]/48" style={{ fontFamily: "var(--font-serif)" }}>{ev.desc}</p>

      {/* "Details" indicator */}
      <div className="mt-1 flex items-center gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
        <div className="h-px flex-1" style={{ background: "rgba(200,155,60,0.3)" }} />
        <span className="text-[0.55rem] tracking-[0.4em] text-[color:var(--color-gold)]/70" style={{ fontFamily: "var(--font-display)" }}>VIEW DETAILS</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 5h6M5.5 2.5L8 5l-2.5 2.5" stroke="rgba(200,155,60,0.7)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* off-site badge */}
      {ev.offsite && (
        <span className="absolute top-3 right-3 text-[0.45rem] tracking-[0.3em] px-1.5 py-0.5"
          style={{ border: "1px solid rgba(200,155,60,0.2)", color: "rgba(200,155,60,0.55)", fontFamily: "var(--font-display)" }}>
          ONLINE
        </span>
      )}
    </motion.button>
  );
}

/* ── Hero ── */
function TheatronHero({ inView }: { inView: boolean }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(92,0,19,0.22) 0%, transparent 60%)" }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2" style={{ background: "radial-gradient(ellipse 90% 50% at 50% 100%, rgba(200,155,60,0.06) 0%, transparent 70%)" }} />

      {["-28%", "-14%", "14%", "28%"].map((x, i) => (
        <motion.div key={i} custom={i * 0.05} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="pointer-events-none absolute inset-y-0"
          style={{ left: `calc(50% + ${x})`, width: "1px", background: "linear-gradient(to bottom, transparent, rgba(200,155,60,0.12) 20%, rgba(200,155,60,0.12) 80%, transparent)" }}
        />
      ))}

      <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="mb-8 flex items-center gap-4">
        <div className="h-px w-12" style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.6))" }} />
        <p className="text-[0.6rem] tracking-[0.6em] text-[color:var(--color-gold)]/70" style={{ fontFamily: "var(--font-display)" }}>DPS R.K. PURAM</p>
        <div className="h-px w-12" style={{ background: "linear-gradient(to left, transparent, rgba(200,155,60,0.6))" }} />
      </motion.div>

      <motion.div custom={0.05} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}>
        <p className="mb-2 text-[clamp(0.65rem,1vw,0.75rem)] tracking-[0.8em] text-[color:var(--color-gold-soft)]/55" style={{ fontFamily: "var(--font-display)" }}>EXPRESSIONS THEATRE CLUB PRESENTS</p>
        <h2 className="text-[clamp(4rem,12vw,10rem)] font-bold leading-none tracking-[0.18em] text-[color:var(--color-ivory)]"
          style={{ fontFamily: "var(--font-display)", textShadow: "0 0 80px rgba(200,155,60,0.2), 0 4px 40px rgba(0,0,0,0.8)" }}>
          THEATRON
        </h2>
        <p className="mt-3 text-[clamp(0.75rem,1.6vw,1rem)] tracking-[0.55em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>THIRST FOR THEATRE</p>
      </motion.div>

      <motion.div custom={0.12} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
        className="my-10 h-px w-32"
        style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.7) 30%, rgba(200,155,60,0.7) 70%, transparent)" }}
      />

      <motion.blockquote custom={0.16} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="max-w-2xl">
        <p className="text-[clamp(1.05rem,2vw,1.4rem)] italic leading-[1.7] text-[color:var(--color-ivory)]/75" style={{ fontFamily: "var(--font-serif)" }}>
          "The stage is not merely the meeting place of all the arts,<br className="hidden sm:block" />
          but is also the return of art to life."
        </p>
        <p className="mt-4 text-[0.6rem] tracking-[0.45em] text-[color:var(--color-gold-soft)]/50" style={{ fontFamily: "var(--font-display)" }}>— OSCAR WILDE</p>
      </motion.blockquote>

      <motion.div custom={0.22} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
        className="mt-14 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
        {[["50+", "Schools"], ["12", "Events"], ["1,500+", "Attendees"], ["1", "Unforgettable Day"]].map(([val, label]) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <span className="text-[clamp(1.8rem,4vw,2.8rem)] font-semibold text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>{val}</span>
            <span className="text-[0.55rem] tracking-[0.45em] text-[color:var(--color-ivory)]/35" style={{ fontFamily: "var(--font-display)" }}>{label.toUpperCase()}</span>
          </div>
        ))}
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32" style={{ background: "linear-gradient(to bottom, transparent, rgba(5,2,2,0.8))" }} />
    </div>
  );
}

/* ── Main export ── */
export default function Theatron() {
  const heroRef   = useRef<HTMLDivElement>(null);
  const eventsRef = useRef<HTMLDivElement>(null);
  const [selectedEvent, setSelectedEvent] = useState<TheatronEvent | null>(null);

  const heroInView   = useInView(heroRef,   { once: true, margin: "-60px" });
  const eventsInView = useInView(eventsRef, { once: true, margin: "-60px" });

  return (
    <>
      {/* ── Modal ── */}
      <AnimatePresence>
        {selectedEvent && (
          <EventModal ev={selectedEvent} onClose={() => setSelectedEvent(null)} />
        )}
      </AnimatePresence>

      {/* ── THEATRON MAIN ── */}
      <section
        id="theatron"
        className="relative w-full overflow-hidden"
        style={{ background: "radial-gradient(ellipse 100% 40% at 50% 0%, rgba(92,0,19,0.08) 0%, transparent 50%), #050202" }}
      >
        <motion.div initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={lineReveal}
          className="absolute inset-x-0 top-0 h-px origin-left"
          style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.55) 30%, rgba(200,155,60,0.55) 70%, transparent)" }}
        />

        {/* HERO */}
        <div ref={heroRef}>
          <TheatronHero inView={heroInView} />
        </div>

        {/* ABOUT STRIP */}
        <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-16">
          <GoldRule />
          <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-24">
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate={heroInView ? "visible" : "hidden"}>
              <p className="mb-5 text-[0.65rem] tracking-[0.6em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>THE FESTIVAL</p>
              <p className="text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.95] text-[color:var(--color-ivory)]/58" style={{ fontFamily: "var(--font-serif)" }}>
                Theatron is the Annual Inter-School Theatre Festival of DPS R.K. Puram's Expressions Theatre Club — a stage where schools from across Delhi NCR and the country converge to celebrate the art of performance. Each year, the festival brings a fresh theme, a new cast of competitors, and the same unwavering spirit of theatre.
              </p>
            </motion.div>
            <motion.div custom={0.1} variants={fadeUp} initial="hidden" animate={heroInView ? "visible" : "hidden"} className="pt-9">
              <p className="text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.95] text-[color:var(--color-ivory)]/58" style={{ fontFamily: "var(--font-serif)" }}>
                Spanning events across acting, script writing, music, dance, direction, and stagecraft, Theatron gives young performers a platform to push their craft in front of eminent jury members drawn from the world of professional arts — and an audience that truly listens.
              </p>
            </motion.div>
          </div>
        </div>

        {/* EVENTS PROGRAMME */}
        <div ref={eventsRef} className="mx-auto max-w-7xl px-6 py-20 lg:px-16">
          <GoldRule />
          <div className="mt-14 mb-12">
            <motion.p custom={0} variants={fadeUp} initial="hidden" animate={eventsInView ? "visible" : "hidden"}
              className="mb-4 text-[0.65rem] tracking-[0.6em] text-[color:var(--color-gold)]" style={{ fontFamily: "var(--font-display)" }}>
              THE PROGRAMME
            </motion.p>
            <motion.h3 custom={0.07} variants={fadeUp} initial="hidden" animate={eventsInView ? "visible" : "hidden"}
              className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-medium tracking-[0.06em] text-[color:var(--color-ivory)]" style={{ fontFamily: "var(--font-display)" }}>
              12 Events.
              <span className="text-[color:var(--color-gold-soft)]/75"> One Venue.</span>
            </motion.h3>
            <motion.p custom={0.12} variants={fadeUp} initial="hidden" animate={eventsInView ? "visible" : "hidden"}
              className="mt-3 text-[clamp(0.8rem,1.2vw,0.9rem)] text-[color:var(--color-ivory)]/35" style={{ fontFamily: "var(--font-serif)" }}>
              Click any event to explore its format, rules, and judging criteria.
            </motion.p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {EVENTS.map((ev, i) => (
              <EventCard key={ev.num} ev={ev} idx={i} inView={eventsInView} onClick={() => setSelectedEvent(ev)} />
            ))}
          </div>
        </div>
      </section>

      {/* ── THE CHRONICLES (year navigation) ── */}
      <TheatronEditions />
    </>
  );
}
