import { useNavigate } from "react-router-dom";

export default function SavingsHero() {
  const navigate = useNavigate();
  return (
    <section className="sh-hero">
      {/* ---------- Ambient background layers ---------- */}
      <div className="sh-bg">
        <div className="sh-bg-wave sh-bg-wave--one" />
        <div className="sh-bg-wave sh-bg-wave--two" />
        <div className="sh-blur-circle sh-blur-circle--a" />
        <div className="sh-blur-circle sh-blur-circle--b" />
        <div className="sh-blur-circle sh-blur-circle--c" />
        <div className="sh-dots" />
      </div>

      <div className="sh-container">
        {/* ---------- Left column ---------- */}
        <div className="sh-left">
          <span className="sh-eyebrow">
            <LeafGlyph className="sh-eyebrow-icon" />
            Smart Savings Plan
          </span>

          <h1 className="sh-heading">
            Small Savings,
            <br />
            Great Future! <span className="sh-highlight">Big Benefits!</span>
          </h1>

          <p className="sh-description">
            A smart investment today, a secure tomorrow with guaranteed growth
            and flexible savings.
          </p>

          <button
            type="button"
            className="sh-cta"
            onClick={() => navigate("/plans")}
          >
            Start Saving Now
            <span className="sh-cta-arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>

        {/* ---------- Right column ---------- */}
        <div className="sh-right">
          <div className="sh-jar-stage">
            <div className="sh-jar-glow" aria-hidden="true" />

            {/* floating leaves */}
            <LeafGlyph className="sh-float-leaf sh-float-leaf--1" />
            <LeafGlyph className="sh-float-leaf sh-float-leaf--2" />
            <LeafGlyph className="sh-float-leaf sh-float-leaf--3" />
            <LeafGlyph className="sh-float-leaf sh-float-leaf--4" />

            <JarIllustration className="sh-jar-svg" />

            {/* premium floating cards, 2x2 grid */}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= Sub-components ================= */

function LeafGlyph({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 4C11 4 4 11 4 20c0 0 9-1 13-5s3-11 3-11z"
        fill="url(#leafGrad)"
      />
      <path
        d="M6 18C10 14 15 10 19.5 5.5"
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="leafGrad" x1="4" y1="20" x2="20" y2="4">
          <stop offset="0" stopColor="#9ACD32" />
          <stop offset="1" stopColor="#C4E86B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* Realistic-ish glass jar with coins, coin stacks, and a growing plant */
function JarIllustration({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 560 480"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Glass jar filled with gold coins and a green plant growing from it, beside increasing stacks of coins"
    >
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#EAF7D5" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="coinTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3D373" />
          <stop offset="1" stopColor="#D4AF37" />
        </linearGradient>
        <linearGradient id="coinSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C89A2D" />
          <stop offset="1" stopColor="#A47E1F" />
        </linearGradient>
        <radialGradient id="jarGlow" cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#EAF7D5" stopOpacity="0.9" />
          <stop offset="1" stopColor="#EAF7D5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stemGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6FA22C" />
          <stop offset="1" stopColor="#9ACD32" />
        </linearGradient>
        <linearGradient id="leafGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B6E15A" />
          <stop offset="1" stopColor="#7CAE2E" />
        </linearGradient>
      </defs>

      {/* soft glow behind jar */}
      <ellipse cx="300" cy="300" rx="230" ry="190" fill="url(#jarGlow)" />

      {/* ground shadow */}
      <ellipse
        cx="300"
        cy="430"
        rx="190"
        ry="18"
        fill="#1F2937"
        opacity="0.08"
      />

      {/* ---- coin stacks (increasing height, left to right) ---- */}
      {[
        { x: 88, stacks: 2 },
        { x: 148, stacks: 3 },
        { x: 208, stacks: 5 },
      ].map((s, si) =>
        Array.from({ length: s.stacks }).map((_, i) => (
          <g
            key={`${si}-${i}`}
            transform={`translate(${s.x}, ${408 - i * 16})`}
          >
            <ellipse cx="0" cy="8" rx="30" ry="10" fill="url(#coinSide)" />
            <ellipse cx="0" cy="0" rx="30" ry="10" fill="url(#coinTop)" />
            <ellipse
              cx="0"
              cy="0"
              rx="19"
              ry="6.2"
              fill="none"
              stroke="#B98F26"
              strokeWidth="1.4"
              opacity="0.6"
            />
          </g>
        )),
      )}

      {/* ---- jar body (glass) ---- */}
      <path
        d="M340 190 L352 400 Q352 424 328 424 L272 424 Q248 424 248 400 L260 190 Z"
        fill="url(#glass)"
        stroke="#BFE79A"
        strokeWidth="2"
      />
      {/* jar neck + lid */}
      <rect
        x="270"
        y="164"
        width="60"
        height="30"
        rx="8"
        fill="url(#glass)"
        stroke="#BFE79A"
        strokeWidth="2"
      />
      <rect
        x="262"
        y="150"
        width="76"
        height="20"
        rx="10"
        fill="#EAF7D5"
        stroke="#CFEBA0"
        strokeWidth="2"
      />

      {/* coins filling inside jar */}
      <g opacity="0.98">
        {[
          [268, 402],
          [292, 406],
          [316, 402],
          [332, 396],
          [272, 384],
          [296, 388],
          [320, 382],
          [278, 366],
          [304, 368],
          [326, 362],
          [284, 348],
          [312, 346],
        ].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx}, ${cy})`}>
            <ellipse cx="0" cy="3" rx="17" ry="6" fill="url(#coinSide)" />
            <ellipse cx="0" cy="0" rx="17" ry="6" fill="url(#coinTop)" />
          </g>
        ))}
      </g>

      {/* glass highlight */}
      <path
        d="M270 200 L262 380"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* ---- plant growing from jar ---- */}
      <path
        d="M300 158 C296 120 306 96 300 60"
        fill="none"
        stroke="url(#stemGrad)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M300 120 C280 108 262 112 250 96"
        fill="none"
        stroke="url(#stemGrad)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M300 96 C318 84 336 86 348 70"
        fill="none"
        stroke="url(#stemGrad)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* leaves on plant */}
      <path
        d="M300 60c-18-6-28 6-32 22 18 4 30-4 32-22z"
        fill="url(#leafGrad2)"
      />
      <path
        d="M300 60c18-6 28 6 32 22-18 4-30-4-32-22z"
        fill="url(#leafGrad2)"
      />
      <path
        d="M250 96c-16-4-24 8-26 22 16 4 27-6 26-22z"
        fill="url(#leafGrad2)"
      />
      <path
        d="M348 70c16-4 24 8 26 22-16 4-27-6-26-22z"
        fill="url(#leafGrad2)"
      />
      <path
        d="M300 120c-14-2-20 8-20 18 14 2 22-6 20-18z"
        fill="url(#leafGrad2)"
      />
    </svg>
  );
}

/* ================= Styles ================= */
