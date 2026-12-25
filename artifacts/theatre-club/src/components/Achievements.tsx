import { useRef, useState } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const lineReveal: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
  },
};

/* ── Data ── */
const STATS = [
  { value: "10", label: "First Positions" },
  { value: "11", label: "Second Positions" },
  { value: "26+", label: "Competitions" },
  { value: "2025–26", label: "Season" },
];

const HIGHLIGHTS = [
  {
    title: "Aaina Nukkad Natak",
    venue: "St. Xavier's, Raj Niwas Marg",
    date: "24 July 2025",
    position: "1st",
    description:
      "A powerful street-play performance that captivated the audience and left a lasting impact. Fourteen performers from Class XII brought the stage alive under the guidance of Ms. Sanya Taneja.",
  },
  {
    title: "The Unscripted Stage",
    venue: "New Era Public School",
    date: "1 August 2025",
    position: "1st",
    description:
      "A surprise event — zero preparation, pure instinct. Rajveer Singh, Kashish Soni, Nandika Pati, Mysha Jain, Parika Talwar, and Pranjal Praveen delivered a deeply thought-provoking improvised performance on Childhood Trauma.",
  },
  {
    title: "Echoes of the Self",
    venue: "GD Goenka School, Sarita Vihar",
    date: "7 October 2025",
    position: "1st",
    description:
      "Viraj Kumar and Ahaan Chopra won the Talk Show competition with a compelling narrative that blended creativity, confidence, and innovation — from scripting to performance.",
  },
  {
    title: "Lights, Camera, Ads Act!",
    venue: "Dwarka International School",
    date: "11 July 2025",
    position: "1st",
    description:
      "Lakshya Kaul and Smyaan Sharma won with their original act 'Khadak Singh Academy' — a humorous and inventive piece that merged marketing imagination with brilliant stage presence.",
  },
  {
    title: "Theatron 2025 — Overall Winners",
    venue: "Delhi Public School R.K. Puram",
    date: "23 August 2025",
    position: "Champions",
    description:
      "Expressions Theatre Club took home the Overall Winners title at Theatron 2025 — the school's flagship annual theatre festival. Members also claimed positions across Ads Act, Courtroom Drama, Dance Drama, Mimicry, and Nukkad Natak.",
  },
  {
    title: "Trash Bots: Puppetry",
    venue: "Delhi Public School, Chandigarh",
    date: "23 August 2025",
    position: "1st",
    description:
      "Vardaan Dogra and Rudraksh (Class X) won the Turning Trash into Tales puppetry competition — a creative triumph of imagination and craftsmanship.",
  },
];

type FilterType = "all" | "1st" | "2nd" | "3rd";

const ALL_EVENTS: {
  date: string;
  event: string;
  venue: string;
  position: string;
}[] = [
  { date: "12 Apr 2025", event: "Stage-A-Verse: Art Poetica", venue: "DPS R.K. Puram", position: "1st Position" },
  { date: "06 May 2025", event: "Oratoria 2025: Inter DPS", venue: "Online", position: "Qualified" },
  { date: "11 Jul 2025", event: "Lights, Camera, Ads Act!", venue: "Dwarka International School", position: "1st Position" },
  { date: "22 Jul 2025", event: "New Zealand Embassy Open Mic", venue: "NZ Embassy, New Delhi", position: "Invitational" },
  { date: "24 Jul 2025", event: "Aaina Nukkad Natak", venue: "St. Xavier's, Raj Niwas Marg", position: "1st Position" },
  { date: "26 Jul 2025", event: "AD-MAD! Ads Act", venue: "Ramjas International School", position: "2nd Position" },
  { date: "26 Jul 2025", event: "The Quiet Ties That Bind — Mime", venue: "DPS R.K. Puram (Humanities Fest)", position: "1st Position" },
  { date: "29 Jul 2025", event: "La Fiesta 2025 — Dramatic Extract", venue: "DPS Indirapuram", position: "2nd Position" },
  { date: "29 Jul 2025", event: "La Fiesta 2025 — Character de facto", venue: "DPS Indirapuram", position: "2nd Position" },
  { date: "01 Aug 2025", event: "The Unscripted Stage", venue: "New Era Public School", position: "1st Position" },
  { date: "23 Aug 2025", event: "Theatron 2025 — Nukkad Natak", venue: "DPS R.K. Puram", position: "3rd Position" },
  { date: "23 Aug 2025", event: "Theatron 2025 — Ads Act", venue: "DPS R.K. Puram", position: "2nd Position" },
  { date: "23 Aug 2025", event: "Theatron 2025 — Mimicry", venue: "DPS R.K. Puram", position: "2nd Position" },
  { date: "23 Aug 2025", event: "Theatron 2025 — Dance Drama", venue: "DPS R.K. Puram", position: "3rd Position" },
  { date: "23 Aug 2025", event: "Theatron 2025 — Courtroom Drama", venue: "DPS R.K. Puram", position: "2nd Position" },
  { date: "23 Aug 2025", event: "Theatron 2025 — Overall Winners", venue: "DPS R.K. Puram", position: "Champions" },
  { date: "23 Aug 2025", event: "Trash Bots: Puppetry — Inter DPS Chandigarh", venue: "DPS Chandigarh", position: "1st Position" },
  { date: "30 Aug 2025", event: "Confluence 3.0 — Ads Act", venue: "Rukmini Devi Public School", position: "2nd Position" },
  { date: "07 Oct 2025", event: "Echoes of the Self — Talk Show", venue: "GD Goenka, Sarita Vihar", position: "1st Position" },
  { date: "09 Oct 2025", event: "Street Play — Nukkad Natak", venue: "Sanskriti School", position: "Participation" },
  { date: "11 Oct 2025", event: "AD-DICTIVE ECOPLAY — Mélange", venue: "DPS Dwarka", position: "2nd Position" },
  { date: "15 Oct 2025", event: "Talk Show — Festival de Cannes", venue: "DPS Greater Faridabad", position: "1st Position" },
  { date: "15 Oct 2025", event: "Story Enactment — Panchtantra", venue: "DPS Greater Faridabad", position: "1st Position" },
  { date: "02 Nov 2025", event: "'Vigyaapan ki Duniya' — Hindi Inter DPS", venue: "DPS Indore", position: "2nd Position" },
  { date: "02 Nov 2025", event: "'Rasanjali' — Hindi Inter DPS", venue: "DPS Indore", position: "2nd Position" },
  { date: "08 Nov 2025", event: "Econfluence: Meme-o-nomics", venue: "DPS Mathura Road", position: "2nd Position" },
  { date: "20 Nov 2025", event: "CBSE Story Telling Competition", venue: "Online", position: "Awaiting Result" },
];

function positionColor(pos: string) {
  if (pos.startsWith("1st") || pos === "Champions") return "text-[color:var(--color-gold)]";
  if (pos.startsWith("2nd")) return "text-[color:var(--color-ivory)]/80";
  if (pos.startsWith("3rd")) return "text-[#cd7f32]/90";
  return "text-[color:var(--color-ivory)]/40";
}

function positionBadge(pos: string) {
  if (pos.startsWith("1st") || pos === "Champions")
    return "border-[color:var(--color-gold)]/50 text-[color:var(--color-gold)] bg-[color:var(--color-gold)]/8";
  if (pos.startsWith("2nd"))
    return "border-[color:var(--color-ivory)]/25 text-[color:var(--color-ivory)]/70 bg-white/5";
  if (pos.startsWith("3rd"))
    return "border-[#cd7f32]/40 text-[#cd7f32]/80 bg-[#cd7f32]/6";
  return "border-[color:var(--color-ivory)]/10 text-[color:var(--color-ivory)]/35 bg-transparent";
}

/* ── Stats row ── */
function StatsRow({ inView }: { inView: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-px border border-[color:var(--color-gold)]/12 sm:grid-cols-4">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          custom={0.1 + i * 0.08}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center justify-center px-6 py-10 text-center"
          style={{ background: "rgba(200,155,60,0.03)" }}
        >
          <span
            className="text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-none text-[color:var(--color-gold)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {s.value}
          </span>
          <span
            className="mt-3 text-[0.6rem] tracking-[0.45em] text-[color:var(--color-ivory)]/45"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {s.label.toUpperCase()}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Highlight card ── */
function HighlightCard({
  item,
  delay,
  inView,
}: {
  item: (typeof HIGHLIGHTS)[0];
  delay: number;
  inView: boolean;
}) {
  return (
    <motion.div
      custom={delay}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="group relative flex flex-col gap-4 border border-[color:var(--color-gold)]/12 p-7 transition-all duration-500 hover:border-[color:var(--color-gold)]/30 hover:bg-[color:var(--color-gold)]/[0.03]"
    >
      {/* top gold line that grows on hover */}
      <div
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[color:var(--color-gold)]/70 to-transparent transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className="text-[0.6rem] tracking-[0.45em] text-[color:var(--color-gold-soft)]/50"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.date}
          </p>
          <h3
            className="mt-1.5 text-[clamp(0.95rem,1.5vw,1.15rem)] font-medium leading-snug tracking-wide text-[color:var(--color-ivory)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.title}
          </h3>
          <p
            className="mt-1 text-[0.65rem] tracking-[0.3em] text-[color:var(--color-ivory)]/35"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.venue.toUpperCase()}
          </p>
        </div>
        <span
          className={`flex-shrink-0 border px-3 py-1 text-[0.6rem] tracking-[0.3em] ${positionBadge(item.position)}`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.position.toUpperCase()}
        </span>
      </div>

      <p
        className="text-[clamp(0.85rem,1.2vw,0.95rem)] leading-[1.85] text-[color:var(--color-ivory)]/50"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {item.description}
      </p>
    </motion.div>
  );
}

/* ── Full record table ── */
function FullRecord({ inView }: { inView: boolean }) {
  const [filter, setFilter] = useState<FilterType>("all");

  const FILTERS: { key: FilterType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "1st", label: "1st Place" },
    { key: "2nd", label: "2nd Place" },
    { key: "3rd", label: "3rd Place" },
  ];

  const filtered = ALL_EVENTS.filter((e) => {
    if (filter === "all") return true;
    if (filter === "1st") return e.position.startsWith("1st") || e.position === "Champions";
    if (filter === "2nd") return e.position.startsWith("2nd");
    if (filter === "3rd") return e.position.startsWith("3rd");
    return true;
  });

  return (
    <motion.div
      custom={0.1}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {/* filter bar */}
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className="border px-4 py-1.5 text-[0.6rem] tracking-[0.4em] transition-all duration-300"
            style={{
              fontFamily: "var(--font-display)",
              borderColor:
                filter === f.key ? "rgba(200,155,60,0.7)" : "rgba(200,155,60,0.15)",
              color:
                filter === f.key
                  ? "var(--color-gold)"
                  : "rgba(243,230,208,0.35)",
              background:
                filter === f.key ? "rgba(200,155,60,0.07)" : "transparent",
            }}
          >
            {f.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr
              className="border-b border-[color:var(--color-gold)]/15 text-[0.6rem] tracking-[0.4em] text-[color:var(--color-gold-soft)]/50"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <th className="pb-3 pr-6 font-normal">DATE</th>
              <th className="pb-3 pr-6 font-normal">COMPETITION</th>
              <th className="hidden pb-3 pr-6 font-normal sm:table-cell">VENUE</th>
              <th className="pb-3 font-normal">RESULT</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ev, i) => (
              <tr
                key={i}
                className="group border-b border-[color:var(--color-gold)]/6 transition-colors hover:bg-[color:var(--color-gold)]/[0.025]"
              >
                <td
                  className="py-3.5 pr-6 text-[0.65rem] tracking-wide text-[color:var(--color-ivory)]/35 whitespace-nowrap"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {ev.date}
                </td>
                <td
                  className="py-3.5 pr-6 text-[clamp(0.78rem,1.1vw,0.9rem)] text-[color:var(--color-ivory)]/75"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {ev.event}
                </td>
                <td
                  className="hidden py-3.5 pr-6 text-[0.65rem] tracking-wide text-[color:var(--color-ivory)]/30 sm:table-cell"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {ev.venue}
                </td>
                <td className="py-3.5 whitespace-nowrap">
                  <span
                    className={`border px-2.5 py-1 text-[0.58rem] tracking-[0.3em] ${positionBadge(ev.position)}`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {ev.position.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

/* ── Main export ── */
export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });
  const tableRef = useRef<HTMLDivElement>(null);
  const tableInView = useInView(tableRef, { once: true, margin: "-60px" });
  const highlightRef = useRef<HTMLDivElement>(null);
  const highlightInView = useInView(highlightRef, { once: true, margin: "-60px" });

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 100% 50% at 20% 40%, rgba(92,0,19,0.09) 0%, transparent 55%), #080303",
      }}
    >
      {/* top divider */}
      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={lineReveal}
        className="absolute inset-x-0 top-0 h-px origin-left"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(200,155,60,0.45) 30%, rgba(200,155,60,0.45) 70%, transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-16">
        {/* Section header */}
        <div className="mb-16">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mb-4 text-[0.65rem] tracking-[0.6em] text-[color:var(--color-gold)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            THE RECORD
          </motion.p>

          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={lineReveal}
            className="mb-8 h-px w-12 origin-left"
            style={{
              background: "linear-gradient(to right, rgba(200,155,60,0.8), transparent)",
            }}
          />

          <motion.h2
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[clamp(1.8rem,4vw,3rem)] font-medium leading-[1.15] tracking-[0.04em] text-[color:var(--color-ivory)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Achievements
            <br />
            <span className="text-[color:var(--color-gold-soft)]/75">
              Season 2025–2026
            </span>
          </motion.h2>

          <motion.p
            custom={0.18}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-6 max-w-xl text-[clamp(0.9rem,1.3vw,1rem)] leading-[1.9] text-[color:var(--color-ivory)]/45"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            From inter-school stages across Delhi to national platforms, Expressions
            Theatre Club has competed — and won — with consistency, creativity, and
            craft. Every result below was earned in front of real audiences and real judges.
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div
          custom={0.22}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-20"
        >
          <StatsRow inView={inView} />
        </motion.div>

        {/* Featured highlights */}
        <div ref={highlightRef} className="mb-20">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={highlightInView ? "visible" : "hidden"}
            className="mb-10 text-[0.65rem] tracking-[0.6em] text-[color:var(--color-gold)]/70"
            style={{ fontFamily: "var(--font-display)" }}
          >
            FEATURED VICTORIES
          </motion.p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((item, i) => (
              <HighlightCard
                key={item.title}
                item={item}
                delay={i * 0.07}
                inView={highlightInView}
              />
            ))}
          </div>
        </div>

        {/* Full record */}
        <div ref={tableRef}>
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={tableInView ? "visible" : "hidden"}
            className="mb-8 text-[0.65rem] tracking-[0.6em] text-[color:var(--color-gold)]/70"
            style={{ fontFamily: "var(--font-display)" }}
          >
            FULL COMPETITION RECORD
          </motion.p>
          <FullRecord inView={tableInView} />
        </div>
      </div>

      {/* bottom divider */}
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
