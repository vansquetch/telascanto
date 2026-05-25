// ── Decorative music note SVG ──────────────────────────────────
export const MusicNote = ({
  style,
  color = "#1A1A1A",
}: {
  style: React.CSSProperties;
  color: string;
}) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill={color}
    style={style}
    aria-hidden
  >
    <path d="M9 3v10.55A4 4 0 1 0 11 17V7h4V3H9z" />
  </svg>
);

// ── Wavy divider SVG ──────────────────────────────────────────
export const WavyDivider = ({ fill = "#FFF8F0", flip = false, style = {} }) => (
  <div
    style={{
      ...style,
      transform: flip ? "scaleY(-1)" : "none",
      lineHeight: 0,
      border: 0,
    }}
  >
    <svg
      viewBox="0 0 1440 59"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", width: "100%" }}
    >
      <path
        d="M0,30 C360,60 720,0 1080,30 C1260,45 1350,15 1440,30 L1440,60 L0,60 Z"
        fill={fill}
      />
    </svg>
  </div>
);
