import { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  type Variants,
} from "framer-motion";
import img2025Stage      from "@assets/WhatsApp_Image_2026-06-08_at_22.54.29_(1)_1780939519112.jpeg";
import img2025ResIpsa    from "@assets/WhatsApp_Image_2026-06-08_at_22.54.30_1780939519111.jpeg";
import img2025DanceDrama from "@assets/WhatsApp_Image_2026-06-08_at_22.54.31_1780939519110.jpeg";
import img2025Valedictory from "@assets/WhatsApp_Image_2026-06-08_at_22.54.29_(2)_1780939519111.jpeg";
import img2025Mime       from "@assets/WhatsApp_Image_2026-06-08_at_22.54.28_1780939519112.jpeg";
import img2025Group      from "@assets/WhatsApp_Image_2026-06-08_at_22.54.29_1780939519112.jpeg";
import img2023DanceDrama  from "@assets/IMG_1253.JPG_1780980147587.jpeg";
import img2023PlayoPoem   from "@assets/IMG_1050.JPG_1780980147588.jpeg";
import img2023BoltBlue    from "@assets/IMG_1107.JPG_1780980147588.jpeg";
import img2023StandUp     from "@assets/IMG_1149.JPG_1780980147589.jpeg";
import img2023Thespian    from "@assets/IMG_1141.JPG_1780980147589.jpeg";
import img2023AdsAct      from "@assets/IMG_1207.JPG_1780980147590.jpeg";
import img2025Group2       from "@assets/DSC06516_1780983891056.JPG";
import img2025Mime2        from "@assets/DSC06607_1780983891057.JPG";
import img2025DanceDrama2  from "@assets/DSC06665_1780983891057.JPG";
import img2025Lamp         from "@assets/DSC06735_1780983891057.JPG";
import img2025StageAThon2  from "@assets/DSC06715_1780983891057.JPG";
import img2025Nukkad       from "@assets/DSC06550_1780983891058.JPG";
import img2022NukkadGoonj  from "@assets/WhatsApp_Image_2026-06-09_at_10.19.38_1780983595809.jpeg";
import img2022DanceDrama   from "@assets/WhatsApp_Image_2026-06-09_at_10.19.01_(3)_1780983595809.jpeg";
import img2022Thespian     from "@assets/WhatsApp_Image_2026-06-09_at_10.19.01_(2)_1780983595810.jpeg";
import img2022Mime         from "@assets/WhatsApp_Image_2026-06-09_at_10.19.01_(1)_1780983595810.jpeg";
import img2022StagePlay    from "@assets/WhatsApp_Image_2026-06-09_at_10.19.01_1780983595810.jpeg";
import img2022Courtroom    from "@assets/WhatsApp_Image_2026-06-09_at_10.19.00_1780983595811.jpeg";

/* ── Types ── */
type GalleryItem = { src: string; label: string; wide: boolean };
type OverallResult = { pos: string; schools: string; highlight: boolean };
type EventResult = { event: string; f: string; s: string; t: string };
type EditionData = {
  year: number;
  theme?: string;
  paras: string[];
  gallery: GalleryItem[];
  overall: OverallResult[];
  results: EventResult[];
};

/* ── edition data ── */
const editions: EditionData[] = [
  {
    year: 2025,
    theme: "Thirst for Theatre",
    paras: [
      "Delhi Public School R.K. Puram's Expressions Theatre Club proudly hosted the annual Theatron on 23 August 2025, under the evocative theme Thirst for Theatre. The festival brought together over 50 schools from Delhi NCR and across India, with a combined footfall of more than 1,500 theatre enthusiasts converging on the school campus for a day dedicated entirely to the performing arts.",
      "Twelve distinctive events — spanning street play, stage play, Shakespearean monologue, poetry enactment, short film, mime, stand-up comedy, dance drama, courtroom drama, advertisement enactment, a surprise event, and mimicry — gave students from classes IX to XII the stage to push their craft to its limits. Judged by eminent jury members drawn from the world of professional arts, from solo monologues to sweeping ensemble productions, every performance left the audience completely spellbound.",
      "The Valedictory Ceremony was a fitting close to a day of extraordinary performance. Chief Guest Mr. Gurpal Singh, a renowned actor of stage and screen, offered words of encouragement that resonated deeply with every aspiring performer in the hall. Guest of Honour Mr. Rahul Mittra added to the sense of occasion, urging students to live fully in each moment and to let their passions boldly shape the trajectories of their lives.",
    ],
    gallery: [
      { src: img2025Nukkad,      label: "Nukkad ki Goonj",        wide: true  },
      { src: img2025Mime2,       label: "Mime Act",                wide: false },
      { src: img2025DanceDrama2, label: "Dance Drama",             wide: false },
      { src: img2025Lamp,        label: "Lamp Lighting Ceremony",  wide: true  },
      { src: img2025StageAThon2, label: "Stage-a-Thon",            wide: false },
      { src: img2025Group2,      label: "Expressions Theatre Club",wide: false },
    ],
    overall: [
      { pos: "Overall Winner", schools: "DPS R.K. Puram & DPS Noida", highlight: true },
    ],
    results: [
      { event: "Nukkad ki Goonj",        f: "DPS Indirapuram",          s: "Apeejay School, Pitampura",     t: "DPS R.K.Puram & Carmel Convent" },
      { event: "Stage-a-Thon",           f: "DPS Mathura Road",          s: "DPS Faridabad",                 t: "DPS Sushant Lok, Gurugram" },
      { event: "Ads Act",                f: "DPS Noida",                 s: "DPS R.K.Puram & Carmel Convent",t: "DPS Indirapuram" },
      { event: "Thespian Coliseum",      f: "Vasant Valley School",      s: "Lotus Valley International, Noida",t: "DPS Patna" },
      { event: "Play-o-Poem",            f: "DPS Noida",                 s: "DPS Greater Noida",             t: "DPS Indirapuram" },
      { event: "Lights, Camera, Action!",f: "DPS Dwarka",                s: "Vasant Valley School",          t: "Carmel Convent School" },
      { event: "Mime Act",               f: "DPS Faridabad",             s: "DPS Patna",                     t: "DPS Indirapuram" },
      { event: "Stand-Up Comedy",        f: "Vasant Valley School",      s: "Tagore International School, EoK",t: "Mayoor School, Noida" },
      { event: "Dance Drama",            f: "DPS Faridabad",             s: "DPS International, Gurugram",   t: "DPS Bulandshahr & DPS R.K.Puram" },
      { event: "Res Ipsa Loquitur",      f: "DPS Noida",                 s: "DPS R.K.Puram & DPS Indirapuram",t: "DPS Faridabad" },
      { event: "Bolt from the Blue",     f: "Mount Abu Public School",   s: "DPS Indirapuram",               t: "DPS Sushant Lok, Gurugram" },
      { event: "Mimicry",                f: "Mount Carmel School, Dwarka",s: "Bal Bharti GBSS & DPS R.K.Puram",t: "DPS Faridabad" },
    ],
  },
  {
    year: 2024,
    theme: "",
    paras: [
      "Delhi Public School R.K. Puram's Expressions Theatre Club hosted the annual Theatron on 3 August 2024. Standing as a beacon of dramatic expression, Theatron 2024 drew nearly 50 schools from Delhi NCR and across the country, giving students from classes IX–XII the stage to showcase their theatrical brilliance. Twelve events were judged by 24 eminent jury members drawn from the world of professional arts.",
      "The twelve competitions — Nukkad ki Goonj, Stage-a-Thon, Ads Act, Thespian Coliseum, Play-o-Poem, Lights Camera Action, Mūkābhinay, Stand-Up Comedy, Dance Drama, Res Ipsa Loquitur, Bolt from the Blue, and Mimicry — spanned the full spectrum of performing arts. Participants embodied Shakespearean characters, reimagined the Seven Stages of Man through poetry, staged courtroom dramas, and delivered spontaneous two-minute performances — all in pursuit of genuine expression.",
      "The Valedictory Ceremony opened with Vice Principal Mr. Mukesh Kumar's address on the importance of participation over victory, followed by a presentation titled 'Theatron Over the Years' that celebrated the festival's enduring legacy. Chief Guest Mr. Arun Shah (Executive Director, Pacific Group of Companies) recalled his own school days at DPS R.K. Puram and urged students to pursue their passions wholeheartedly. Principal Ms. Padma Srinivasan commended the Expressions Theatre Club and Teacher-in-Charge Ms. Sanya Taneja for the success of the event.",
    ],
    gallery: [
      { src: img2025Stage,       label: "Stage-a-Thon",            wide: true  },
      { src: img2025ResIpsa,     label: "Res Ipsa Loquitur",        wide: false },
      { src: img2025DanceDrama,  label: "Dance Drama",              wide: false },
      { src: img2025Valedictory, label: "Valedictory Ceremony",     wide: true  },
      { src: img2025Mime,        label: "Mime Act",                 wide: false },
      { src: img2025Group,       label: "Expressions Theatre Club", wide: false },
    ],
    overall: [
      { pos: "Overall Winners", schools: "DPS R.K. Puram & DPS Noida", highlight: true },
    ],
    results: [
      { event: "Nukkad ki Goonj",        f: "DPS Patna",                       s: "DPS Noida",                            t: "DAV Public School Sector-14, Gurugram" },
      { event: "Stage-a-Thon",           f: "The Heritage School",              s: "DPS Patna",                            t: "DPS R.K.Puram & Venkateshwar International" },
      { event: "Ads Act",                f: "Tagore International School, EoK", s: "DPS Noida",                            t: "Apeejay School Pitampura" },
      { event: "Thespian Coliseum",      f: "Vasant Valley School",             s: "DPS Mathura Road",                     t: "DAV Public School Sector-14, Gurugram" },
      { event: "Play-o-Poem",            f: "Springdales School, Dhaula Kuan",  s: "DPS Patna",                            t: "DPS Faridabad" },
      { event: "Lights, Camera, Action!",f: "DPS Noida",                        s: "DAV Public School Sector-14, Gurugram",t: "The Indian School" },
      { event: "Mime Act",               f: "Apeejay School Pitampura",         s: "Venkateshwar International School",    t: "Mayoor School, Noida" },
      { event: "Stand-Up Comedy",        f: "New Era Public School Mayapuri",   s: "DPS Patna",                            t: "DPS Noida" },
      { event: "Dance Drama",            f: "DPS Noida",                        s: "Venkateshwar International School",    t: "DPS Bulandshahr" },
      { event: "Res Ipsa Loquitur",      f: "DPS Noida",                        s: "DPS Bulandshahr",                      t: "Army Public School, Dhaula Kuan" },
      { event: "Bolt from the Blue",     f: "Lotus Valley International, Noida",s: "Vasant Valley School",                 t: "DPS Sushant Lok, Gurugram" },
      { event: "Mimicry",                f: "Vasant Valley School",             s: "DPS Sushant Lok, Gurugram",            t: "The Indian School" },
    ],
  },
  {
    year: 2023,
    theme: "",
    paras: [
      "Delhi Public School R.K. Puram's Expressions Theatre Club hosted the annual Theatron on 5 August 2023 — one of the most renowned inter-school theatrical events in the country. The festival welcomed overwhelming participation from schools across Delhi NCR, bringing raw talent and healthy competition to the stage for students of classes IX to XII. The event commenced with the lighting of the lamp by Principal Ms. Padma Srinivasan and the Vice Principals, accompanied by the event judges and Teacher-in-Charge Ms. Sanya Taneja.",
      "Eleven sub-events offered passionate young thespians a wide canvas of expression: Nukkad ki Goonj, Stage-a-Thon, Ads Act, Thespian Coliseum, Play-o-Poem, Lights Camera Action, Mūkābhinay, Stand-Up Comedy, Dance Drama, Res Ipsa Loquitur, and Bolt from the Blue. Running simultaneously across the AVH, Seminar Room, D-Block, and OAT from 8:00 a.m. to 11:30 a.m., the events showcased every dimension of theatrical craft — from Shakespearean soliloquy and silent mime to spontaneous two-minute performances.",
      "The Valedictory Ceremony was graced by Chief Guest Mr. Harinder Sikka — renowned author, ex-Naval Officer, and the mind behind Calling Sehmat, which inspired the celebrated film Raazi. He addressed the gathering on the importance of passion and duty, and shared personal anecdotes that inspired every theatre enthusiast present. Principal Ms. Padma Srinivasan commended the participants and the Expressions Theatre Club for producing an event of such magnitude before Ms. Sanya Taneja proposed a warm vote of thanks. The ceremony concluded on a patriotic note with the singing of the National Anthem.",
    ],
    gallery: [
      { src: img2023DanceDrama, label: "Dance Drama",        wide: true  },
      { src: img2023AdsAct,     label: "Ads Act",            wide: false },
      { src: img2023Thespian,   label: "Thespian Coliseum",  wide: false },
      { src: img2023PlayoPoem,  label: "Play-o-Poem",        wide: true  },
      { src: img2023BoltBlue,   label: "Bolt from the Blue", wide: false },
      { src: img2023StandUp,    label: "Stand-Up Comedy",    wide: false },
    ],
    overall: [
      { pos: "Overall Winner", schools: "DPS Noida", highlight: true },
    ],
    results: [
      { event: "Nukkad ki Goonj",        f: "DPS Noida",                          s: "Mount St. Mary's School",         t: "Venkateshwar International School" },
      { event: "Stage-a-Thon",           f: "Hansraj Model School",               s: "Springdales School & DPS R.K.Puram",t: "DPS Mathura Road" },
      { event: "Ads Act",                f: "DPS Noida",                          s: "DPS Bulandshahr",                  t: "DPS Faridabad & DPS R.K.Puram" },
      { event: "Thespian Coliseum",      f: "Vasant Valley School",               s: "DPS Faridabad",                    t: "Lotus Valley International School" },
      { event: "Play-o-Poem",            f: "Springdales School",                 s: "DPS Vasant Kunj",                  t: "DPS Rohini" },
      { event: "Lights, Camera, Action!",f: "DAV Gurgaon",                        s: "Vasant Valley School",             t: "Cambridge Foundation School" },
      { event: "Mime Act",               f: "Venkateshwar International School",  s: "Lotus Valley International School", t: "Mayoor School, Noida" },
      { event: "Stand-Up Comedy",        f: "DPS Vasant Kunj",                    s: "Indraprastha World School",        t: "Paul George School" },
      { event: "Dance Drama",            f: "Army Public School, Dhaula Kuan",    s: "Springdales School",               t: "DPS Bulandshahr" },
      { event: "Res Ipsa Loquitur",      f: "DPS Noida",                          s: "DPS Indirapuram",                  t: "Paul George School" },
      { event: "Bolt from the Blue",     f: "DPS Sushant Lok",                    s: "Vasant Valley School",             t: "The Mother's International School" },
    ],
  },
  {
    year: 2022,
    theme: "",
    paras: [
      "Delhi Public School R.K. Puram's Expressions Theatre Club hosted Theatron 2022 on 1 October 2022 — one of the most prestigious inter-school theatre festivals in the country — marking a jubilant return to the stage after the creative curtailment of the covid years. The festival brought together 36 schools, 22 eminent jury members, and a footfall of approximately 1,000 individuals for eleven categories of theatrical competition, ten held on-site and one conducted off-site.",
      "The eleven events — Stage Play, Street Play, Ads Act, Play-o-Poem, Courtroom Drama, Dance Drama, Stand-Up Comedy, Thespian Coliseum, Mime, Movie Making, and the Surprise Event — ran simultaneously across the AVH, Seminar Room, D-Block, and OAT from 8:30 to 11:30 a.m. Each event was judged by seasoned professionals from India's theatre, film, and arts community, bringing an extraordinary standard of mentorship and evaluation to every performance.",
      "The Valedictory Ceremony commenced in the AVH at 12 p.m., presided over by Principal Ms. Padma Srinivasan, who felicitated the jury members and spoke warmly of Teacher-in-Charge Ms. Sanya Taneja's tireless dedication to the Expressions Theatre Club. A short film charting the journey of theatre at DPS R.K. Puram was screened to a deeply moved audience. The winners were announced by Ms. Taneja, who expressed sincere gratitude to alumni, teachers, and participants alike. The ceremony concluded on a patriotic note with the singing of the National Anthem.",
    ],
    gallery: [
      { src: img2022NukkadGoonj, label: "Nukkad ki Goonj",    wide: true  },
      { src: img2022DanceDrama,  label: "Dance Drama",         wide: false },
      { src: img2022Thespian,    label: "Thespian Coliseum",   wide: false },
      { src: img2022Mime,        label: "Mime",                wide: true  },
      { src: img2022StagePlay,   label: "Stage Play",          wide: false },
      { src: img2022Courtroom,   label: "Courtroom Drama",     wide: false },
    ],
    overall: [
      { pos: "Overall Winner", schools: "Springdales Public School, Dhaula Kuan", highlight: true },
    ],
    results: [
      { event: "Nukkad ki Goonj",        f: "Indraprastha World School",                 s: "The Shri Ram School, Aravali",              t: "DPS Noida" },
      { event: "Stage-a-Thon",           f: "Springdales Public School, Dhaula Kuan",    s: "Sadhu Vaswani International School for Girls",t: "Hansraj Model School" },
      { event: "Ads Act",                f: "Springdales Public School, Dhaula Kuan",    s: "DPS Noida",                                 t: "Apeejay School & DPS R.K. Puram (Tie)" },
      { event: "Thespian Coliseum",      f: "Cambridge School, Srinivaspuri",            s: "DPS Rohini",                                t: "DPS Greater Noida" },
      { event: "Play-o-Poem",            f: "St. Xavier's Sr. Sec. School",              s: "Springdales Public School, Dhaula Kuan",    t: "Summerfields School" },
      { event: "Mime",                   f: "Venkateshwar International School",         s: "DPS Indirapuram",                           t: "Springdales Public School, Dhaula Kuan" },
      { event: "Lights, Camera, Action!",f: "DPS Indirapuram",                           s: "DPS Dimapur",                               t: "Suncity School, Sector 54" },
      { event: "Stand-Up Comedy",        f: "Darbari Lal DAV Model School",              s: "Venkateshwar Global School",                t: "Indraprastha World School" },
      { event: "Dance Drama",            f: "Springdales Public School, Dhaula Kuan",    s: "DPS Indirapuram",                           t: "DPS Mathura Road" },
      { event: "Courtroom Drama",        f: "Hansraj Model School",                      s: "DPS Indirapuram",                           t: "Indraprastha World School" },
      { event: "Bolt from the Blue",     f: "Indraprastha World School",                 s: "Springdales Public School, Dhaula Kuan",    t: "The Shri Ram School, Aravali" },
    ],
  },
];

const YEARS = editions.map((e) => e.year);

/* ── Tiny shared helpers ── */
function GoldRule() {
  return (
    <div className="h-px w-full" style={{
      background: "linear-gradient(to right, transparent, rgba(200,155,60,0.35) 25%, rgba(200,155,60,0.35) 75%, transparent)"
    }} />
  );
}

/* ── Gallery slot ── */
function GallerySlot({ src, label, wide, idx, onClick }: { src: string; label: string; wide: boolean; idx: number; onClick: () => void }) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: idx * 0.06 }}
      className={`group relative cursor-pointer overflow-hidden ${wide ? "col-span-2" : ""}`}
      style={{ border: "1px solid rgba(200,155,60,0.14)", aspectRatio: wide ? "16/9" : "4/5" }}
    >
      <img src={src} alt={label} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(5,2,2,0.35) 0%, transparent 50%)" }} />
      {["top-3 left-3 border-t border-l","top-3 right-3 border-t border-r","bottom-3 left-3 border-b border-l","bottom-3 right-3 border-b border-r"].map((c, i) => (
        <div key={i} className={`absolute h-5 w-5 ${c} transition-colors duration-400`}
          style={{ borderColor: "rgba(200,155,60,0.4)" }} />
      ))}
      {/* zoom hint icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="flex h-10 w-10 items-center justify-center rounded-full"
          style={{ background: "rgba(5,2,2,0.6)", border: "1px solid rgba(200,155,60,0.5)" }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2h4M2 2v4M14 2h-4M14 2v4M2 14h4M2 14v-4M14 14h-4M14 14v-4" stroke="rgba(200,155,60,0.9)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Lightbox arrow button ── */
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
        <path
          d={isPrev ? "M11 3L5 9L11 15" : "M7 3L13 9L7 15"}
          stroke={hovered ? "rgba(200,155,60,1)" : "rgba(200,155,60,0.45)"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: "stroke 0.25s" }}
        />
      </svg>
    </button>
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
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape")     onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(3,1,1,0.95)", backdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      {/* counter */}
      <p className="absolute top-7 left-1/2 -translate-x-1/2 text-[0.5rem] tracking-[0.5em] text-[color:var(--color-ivory)]/30 z-10"
        style={{ fontFamily: "var(--font-display)" }}>
        {idx + 1} — {total}
      </p>

      {/* prev arrow */}
      <LightboxArrow direction="prev" onClick={e => { e.stopPropagation(); prev(); }} />

      {/* next arrow */}
      <LightboxArrow direction="next" onClick={e => { e.stopPropagation(); next(); }} />

      {/* image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center px-16 sm:px-24"
          onClick={e => e.stopPropagation()}
        >
          {/* close button above image */}
          <CloseButton onClose={() => onClose()} />

          <img
            src={items[idx].src}
            alt={items[idx].label}
            className="max-h-[75vh] max-w-full object-contain"
            style={{ border: "1px solid rgba(200,155,60,0.2)", boxShadow: "0 0 80px rgba(0,0,0,0.8)" }}
          />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

/* ── Close button above image ── */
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
        transition: "border-color 0.2s, background 0.2s, box-shadow 0.2s, color 0.2s",
        fontFamily: "var(--font-display)",
        fontSize: "0.85rem",
      }}
    >
      ✕
    </button>
  );
}

/* ── Coming soon panel ── */
function ComingSoon({ year }: { year: number }) {
  return (
    <motion.div
      key="coming-soon"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative flex min-h-[480px] flex-col items-center justify-center overflow-hidden py-24"
      style={{ border: "1px solid rgba(200,155,60,0.08)" }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full" style={{
        background: "radial-gradient(ellipse 40% 55% at 50% 0%, rgba(200,155,60,0.07) 0%, transparent 70%)"
      }} />
      {["-20%", "0%", "20%"].map((x, i) => (
        <div key={i} className="pointer-events-none absolute inset-y-0"
          style={{ left: `calc(50% + ${x})`, width: "1px", background: "linear-gradient(to bottom, rgba(200,155,60,0.08), transparent 80%)" }} />
      ))}
      <div className="relative flex flex-col items-center gap-5 text-center">
        <div className="h-px w-12" style={{ background: "rgba(200,155,60,0.35)" }} />
        <p className="text-[0.55rem] tracking-[0.55em] text-[color:var(--color-gold)]/40" style={{ fontFamily: "var(--font-display)" }}>
          THEATRON {year}
        </p>
        <p className="text-[clamp(1.4rem,3vw,2rem)] italic text-[color:var(--color-ivory)]/25" style={{ fontFamily: "var(--font-serif)" }}>
          The curtain is yet to rise<br />on this edition.
        </p>
        <p className="max-w-xs text-[clamp(0.8rem,1.1vw,0.9rem)] leading-[1.9] text-[color:var(--color-ivory)]/20" style={{ fontFamily: "var(--font-serif)" }}>
          Content for Theatron {year} is coming soon.
        </p>
        <div className="h-px w-12" style={{ background: "rgba(200,155,60,0.35)" }} />
      </div>
    </motion.div>
  );
}

/* ── Year selector — spotlight nav ── */
function YearNav({ active, onChange }: { active: number; onChange: (y: number) => void }) {
  return (
    <div className="relative flex items-end justify-center gap-2 sm:gap-6 md:gap-10 pb-1">
      {editions.map(({ year }) => {
        const isActive = year === active;
        return (
          <button
            key={year}
            onClick={() => onChange(year)}
            className="group relative flex flex-col items-center gap-2 px-3 py-2 focus:outline-none"
          >
            {isActive && (
              <motion.div
                layoutId="year-glow"
                className="pointer-events-none absolute inset-0 rounded-sm"
                style={{ background: "radial-gradient(ellipse 80% 90% at 50% 60%, rgba(200,155,60,0.13) 0%, transparent 80%)" }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              />
            )}
            <motion.span
              animate={{
                color: isActive ? "rgba(200,155,60,1)" : "rgba(243,230,208,0.18)",
                scale: isActive ? 1.08 : 1,
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-[clamp(1.8rem,5vw,3.2rem)] font-semibold leading-none tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {year}
            </motion.span>
            <motion.div
              animate={{ scaleX: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-full origin-center"
              style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.85) 30%, rgba(200,155,60,0.85) 70%, transparent)" }}
            />
          </button>
        );
      })}
    </div>
  );
}

/* ── Full edition content (any year with data) ── */
function EditionContent({ data }: { data: EditionData }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <motion.div
      key={`edition-${data.year}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AnimatePresence>
        {lightboxIdx !== null && (
          <GalleryLightbox
            items={data.gallery}
            startIdx={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
          />
        )}
      </AnimatePresence>
      {/* paras */}
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 mb-16">
        <div className="flex flex-col gap-6">
          {data.paras.slice(0, 2).map((p, i) => (
            <motion.p key={i}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.95] text-[color:var(--color-ivory)]/55"
              style={{ fontFamily: "var(--font-serif)" }}
              dangerouslySetInnerHTML={{ __html: p }}
            />
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          className="text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.95] text-[color:var(--color-ivory)]/55 lg:pt-0"
          style={{ fontFamily: "var(--font-serif)" }}
          dangerouslySetInnerHTML={{ __html: data.paras[2] }}
        />
      </div>

      {data.gallery.length > 0 && (
        <>
          <GoldRule />
          <div className="mt-14 mb-8">
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="mb-3 text-[0.6rem] tracking-[0.6em] text-[color:var(--color-gold)]"
              style={{ fontFamily: "var(--font-display)" }}>IN FRAMES</motion.p>
            <motion.h4 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[clamp(1.2rem,2.5vw,1.8rem)] font-medium tracking-[0.06em] text-[color:var(--color-ivory)]"
              style={{ fontFamily: "var(--font-display)" }}>
              Gallery
              <span className="text-[color:var(--color-gold-soft)]/55"> — Theatron {data.year}</span>
            </motion.h4>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.14 }}
              className="mt-3 max-w-lg text-[clamp(0.8rem,1.1vw,0.9rem)] leading-[1.9] text-[color:var(--color-ivory)]/35"
              style={{ fontFamily: "var(--font-serif)" }}>
              Moments from the stage, the wings, and everything in between.
            </motion.p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 mb-20">
            {data.gallery.map((item, i) => (
              <GallerySlot key={i} src={item.src} label={item.label} wide={item.wide} idx={i} onClick={() => setLightboxIdx(i)} />
            ))}
          </div>
        </>
      )}

      <GoldRule />

      {/* results */}
      <div className="mt-14">
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="mb-3 text-[0.6rem] tracking-[0.6em] text-[color:var(--color-gold)]"
          style={{ fontFamily: "var(--font-display)" }}>THE RESULTS</motion.p>
        <motion.h4 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-12 text-[clamp(1.2rem,2.5vw,1.8rem)] font-medium tracking-[0.06em] text-[color:var(--color-ivory)]"
          style={{ fontFamily: "var(--font-display)" }}>
          Scoreboard
          <span className="text-[color:var(--color-gold-soft)]/55"> — Theatron {data.year}</span>
        </motion.h4>

        {/* Overall Winner — full-width extravagant banner */}
        {data.overall[0] && (
          <motion.div
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-14 overflow-hidden px-8 py-14 text-center"
            style={{
              border: "1px solid rgba(200,155,60,0.45)",
              background: "radial-gradient(ellipse 90% 160% at 50% 50%, rgba(92,0,19,0.28) 0%, rgba(5,2,2,0) 65%), rgba(200,155,60,0.03)",
            }}
          >
            {/* top shimmer rule */}
            <div className="absolute inset-x-0 top-0 h-px"
              style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.9) 20%, rgba(200,155,60,0.9) 80%, transparent)" }} />
            {/* bottom shimmer rule */}
            <div className="absolute inset-x-0 bottom-0 h-px"
              style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.4) 20%, rgba(200,155,60,0.4) 80%, transparent)" }} />

            {/* corner bracket decorations */}
            {["top-0 left-0 border-t-2 border-l-2","top-0 right-0 border-t-2 border-r-2","bottom-0 left-0 border-b-2 border-l-2","bottom-0 right-0 border-b-2 border-r-2"].map((c,i) => (
              <div key={i} className={`pointer-events-none absolute h-10 w-10 ${c}`} style={{ borderColor: "rgba(200,155,60,0.7)" }} />
            ))}

            {/* lateral wing lines */}
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-14">
              <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.5))" }} />
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-14">
              <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, rgba(200,155,60,0.5))" }} />
            </div>

            {/* ambient spotlight from above */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-full"
              style={{ background: "radial-gradient(ellipse 50% 40% at 50% 0%, rgba(200,155,60,0.09) 0%, transparent 70%)" }} />

            {/* content */}
            <div className="relative flex flex-col items-center gap-5">
              <div className="flex items-center gap-5">
                <div className="h-px w-12 sm:w-24"
                  style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.7))" }} />
                <p className="text-[0.55rem] tracking-[0.8em] text-[color:var(--color-gold)]"
                  style={{ fontFamily: "var(--font-display)" }}>OVERALL WINNER</p>
                <div className="h-px w-12 sm:w-24"
                  style={{ background: "linear-gradient(to left, transparent, rgba(200,155,60,0.7))" }} />
              </div>

              <p className="text-[clamp(1.6rem,4vw,3rem)] font-semibold leading-tight tracking-[0.06em] text-[color:var(--color-ivory)]"
                style={{ fontFamily: "var(--font-display)", textShadow: "0 0 60px rgba(200,155,60,0.25), 0 2px 20px rgba(0,0,0,0.8)" }}>
                {data.overall[0].schools}
              </p>

              <div className="flex items-center gap-3">
                <div className="h-px w-8" style={{ background: "rgba(200,155,60,0.45)" }} />
                <p className="text-[0.55rem] tracking-[0.5em] text-[color:var(--color-gold-soft)]/40"
                  style={{ fontFamily: "var(--font-display)" }}>
                  THEATRON {data.year}
                </p>
                <div className="h-px w-8" style={{ background: "rgba(200,155,60,0.45)" }} />
              </div>
            </div>
          </motion.div>
        )}

        {/* per-event table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[color:var(--color-gold)]/12 text-[0.55rem] tracking-[0.4em] text-[color:var(--color-gold-soft)]/45" style={{ fontFamily: "var(--font-display)" }}>
                <th className="pb-3 pr-6 font-normal w-[22%]">EVENT</th>
                <th className="pb-3 pr-4 font-normal"><span className="text-[color:var(--color-gold)]/70">1ST</span></th>
                <th className="pb-3 pr-4 font-normal hidden sm:table-cell">2ND</th>
                <th className="pb-3 font-normal hidden md:table-cell">3RD</th>
              </tr>
            </thead>
            <tbody>
              {data.results.map((r, i) => (
                <motion.tr key={r.event}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className="border-b border-[color:var(--color-gold)]/6 transition-colors hover:bg-[color:var(--color-gold)]/[0.02]">
                  <td className="py-4 pr-6 text-[0.62rem] tracking-[0.22em] text-[color:var(--color-ivory)]/40 align-top" style={{ fontFamily: "var(--font-display)" }}>{r.event.toUpperCase()}</td>
                  <td className="py-4 pr-4 align-top"><span className="text-[clamp(0.73rem,1vw,0.85rem)] text-[color:var(--color-gold-soft)]/85" style={{ fontFamily: "var(--font-serif)" }}>{r.f}</span></td>
                  <td className="py-4 pr-4 hidden sm:table-cell align-top"><span className="text-[clamp(0.73rem,1vw,0.85rem)] text-[color:var(--color-ivory)]/48" style={{ fontFamily: "var(--font-serif)" }}>{r.s}</span></td>
                  <td className="py-4 hidden md:table-cell align-top"><span className="text-[clamp(0.73rem,1vw,0.85rem)] text-[color:var(--color-ivory)]/32" style={{ fontFamily: "var(--font-serif)" }}>{r.t}</span></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main export ── */
export default function TheatronEditions() {
  const [activeYear, setActiveYear] = useState<number>(2025);
  const [prevYear, setPrevYear] = useState<number>(2025);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const direction = activeYear >= prevYear ? 1 : -1;

  function handleYearChange(year: number) {
    if (year === activeYear) return;
    setPrevYear(activeYear);
    setActiveYear(year);
  }

  const activeEdition = editions.find((e) => e.year === activeYear)!;
  const hasContent = activeEdition.paras.length > 0;

  const contentVariants: Variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60, transition: { duration: 0.4, ease: [0.4, 0, 1, 0.6] } }),
  };

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden" style={{ background: "rgba(5,2,2,1)" }}>
      {/* top divider */}
      <div className="h-px w-full" style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.25) 30%, rgba(200,155,60,0.25) 70%, transparent)" }} />

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-16">

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-[0.6rem] tracking-[0.7em] text-[color:var(--color-gold)]/55"
            style={{ fontFamily: "var(--font-display)" }}>
            A STAGE THROUGH TIME
          </p>
          <h2 className="text-[clamp(2rem,5vw,3.8rem)] font-semibold leading-tight tracking-[0.08em] text-[color:var(--color-ivory)]"
            style={{ fontFamily: "var(--font-display)", textShadow: "0 2px 40px rgba(200,155,60,0.12)" }}>
            The Chronicles
          </h2>
          <p className="mt-4 mx-auto max-w-lg text-[clamp(0.88rem,1.3vw,1rem)] italic leading-[1.85] text-[color:var(--color-ivory)]/38"
            style={{ fontFamily: "var(--font-serif)" }}>
            Every year, Theatron writes a new chapter. Revisit the editions that shaped the festival.
          </p>
        </motion.div>

        {/* ── Year navigation ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="mb-16"
        >
          <YearNav active={activeYear} onChange={handleYearChange} />
          <div className="mt-4 h-px w-full" style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.12) 20%, rgba(200,155,60,0.12) 80%, transparent)" }} />
        </motion.div>

        {/* ── Year content (animated) ── */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeYear}
              custom={direction}
              variants={contentVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {hasContent ? (
                <EditionContent data={activeEdition} />
              ) : (
                <ComingSoon year={activeYear} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* bottom divider */}
      <div className="h-px w-full" style={{ background: "linear-gradient(to right, transparent, rgba(200,155,60,0.18) 30%, rgba(200,155,60,0.18) 70%, transparent)" }} />
    </section>
  );
}
