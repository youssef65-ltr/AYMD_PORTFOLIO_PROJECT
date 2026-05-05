import { useState, useEffect, useRef } from "react";

/* ── Google Fonts injection ─────────────────────────────────────────── */
const _link = document.createElement("link");
_link.rel = "stylesheet";
_link.href =
  "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@1,700&display=swap";
document.head.appendChild(_link);

/* ── Data ───────────────────────────────────────────────────────────── */
const IMAGES = [
  { url: "chipsyDor.png",      label: "Chipsy D'Or"   },
  { url: "ivaDerma.png",       label: "IvaDerma"       },
  { url: "isat.png",           label: "ISAT"           },
  { url: "fitHouse.png",       label: "Fit House"      },
  { url: "Dr_kawtar.png",      label: "Dr. Kawtar"     },
  { url: "mayadine.png",       label: "Mayadine"       },
  { url: "comiciliation.png",  label: "Comiciliation"  },
  { url: "AYMD_dron.png",      label: "AYMD Dron"      },
];

/* Fallback card tones (shown when image fails / not found) */
const FALLBACK_GRADIENTS = [
  ["#3d1a00", "#0d0600"],
  ["#1f0035", "#080010"],
  ["#003322", "#000f0a"],
  ["#2e2600", "#0e0b00"],
  ["#002e2e", "#000c0c"],
  ["#33001a", "#0d0008"],
  ["#12123d", "#060615"],
  ["#2e1400", "#0e0700"],
];

const COUNT  = IMAGES.length;
const RADIUS = 320; // cylinder radius in px

/* ── Component ──────────────────────────────────────────────────────── */
export default function Carousel3D() {
  const carouselRef = useRef(null);
  const rafRef      = useRef(null);
  const angleRef    = useRef(0);        // accumulated rotation (deg)
  const isDragging  = useRef(false);
  const startX      = useRef(0);
  const dragBase    = useRef(0);        // angle at drag-start

  const [activeIdx, setActiveIdx] = useState(0);

  /* ── Auto-rotate via rAF ── */
  useEffect(() => {
    const SPEED = 0.018; // °/ms
    let prevTime = null;

    const tick = (now) => {
      if (!isDragging.current) {
        if (prevTime !== null) {
          angleRef.current += SPEED * (now - prevTime);
          applyTransform();
          const norm = ((angleRef.current % 360) + 360) % 360;
          setActiveIdx(Math.round((norm / 360) * COUNT) % COUNT);
        }
        prevTime = now;
      } else {
        prevTime = null;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const applyTransform = () => {
    if (carouselRef.current)
      carouselRef.current.style.transform = `rotateY(${angleRef.current}deg)`;
  };

  /* ── Mouse drag ── */
  const onMouseDown = (e) => {
    isDragging.current = true;
    startX.current     = e.clientX;
    dragBase.current   = angleRef.current;
    e.preventDefault();
  };
  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    angleRef.current = dragBase.current + (e.clientX - startX.current) * 0.4;
    applyTransform();
  };
  const onMouseUp = () => { isDragging.current = false; };

  /* ── Touch drag ── */
  const onTouchStart = (e) => {
    isDragging.current = true;
    startX.current     = e.touches[0].clientX;
    dragBase.current   = angleRef.current;
  };
  const onTouchMove = (e) => {
    if (!isDragging.current) return;
    angleRef.current = dragBase.current + (e.touches[0].clientX - startX.current) * 0.4;
    applyTransform();
  };
  const onTouchEnd = () => { isDragging.current = false; };

  /* ── Render ── */
  return (
    <div
      style={styles.root}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {/* ── Ghost watermark ── */}
      <div style={styles.watermark}>PORTFOLIO</div>

      {/* ── Decorative top rule ── */}
      <div style={styles.ruleTop} />

      {/* ── Header ── */}
      <div style={styles.header}>
        <p style={styles.eyebrow}>— selected works —</p>
        <h1 style={styles.title}>OUR CLIENTS</h1>
      </div>

      {/* ── 3-D Scene ── */}
      <div
        style={styles.scene}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div ref={carouselRef} style={styles.carousel}>
          {IMAGES.map((img, i) => {
            const angleDeg = (360 / COUNT) * i;
            const angleRad = (2 * Math.PI / COUNT) * i;
            const scaleX   = Math.abs(Math.cos(angleRad)) * 0.18 + 0.82;
            const [c1, c2] = FALLBACK_GRADIENTS[i % FALLBACK_GRADIENTS.length];
            const num      = String(i + 1).padStart(2, "0");

            return (
              <div
                key={i}
                style={{
                  ...styles.slide,
                  transform: `rotateY(${angleDeg}deg) translateZ(${RADIUS}px) scaleX(${scaleX})`,
                  background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`,
                }}
              >
                {/* ── Real image (hidden on error) ── */}
                <img
                  src={"images/sliderImages/"+img.url}
                  alt={img.label}
                  loading="lazy"
                  style={styles.img}
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />

                {/* ── Glass-sheen overlay ── */}
                <div style={styles.sheen} />

                {/* ── Bottom fade ── */}
                <div style={styles.bottomFade} />

                {/* ── Label ── */}
                <div style={styles.cardLabelWrap}>
                  <span style={styles.cardLabel}>{img.label}</span>
                </div>

                {/* ── Corner brackets ── */}
                <div style={{ ...styles.corner, ...styles.cornerTR }} />
                <div style={{ ...styles.corner, ...styles.cornerBL }} />
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Indicator dots ── */}
      <div style={styles.dotsRow}>
        {IMAGES.map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.dot,
              width:      i === activeIdx ? "28px" : "6px",
              background: i === activeIdx
                ? "#1a78c2"
                : "rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>


      {/* ── Decorative bottom rule ── */}
      <div style={styles.ruleBottom} />
    </div>
  );
}

/* ── Static styles object ───────────────────────────────────────────── */
const BLUE  = "#1a78c2";
const CREAM = "#F5F3ED";

const styles = {
  root: {
    width:          "100%",
    minHeight:      "100vh",
    background:     "#080808",
    display:        "flex",
    flexDirection:  "column",
    alignItems:     "center",
    justifyContent: "center",
    overflow:       "hidden",
    position:       "relative",
    userSelect:     "none",
    WebkitUserSelect: "none",
  },
  watermark: {
    position:      "absolute",
    top:           "50%",
    left:          "50%",
    transform:     "translate(-50%, -50%)",
    fontFamily:    "'Bebas Neue', sans-serif",
    fontStyle:     "italic",
    fontSize:      "clamp(100px, 22vw, 280px)",
    color:         "rgba(201,169,110,0.035)",
    whiteSpace:    "nowrap",
    pointerEvents: "none",
    lineHeight:    1,
  },
  ruleTop: {
    position:   "absolute",
    top:        0,
    left:       0,
    right:      0,
    height:     "1px",
    background: `linear-gradient(90deg, transparent, ${BLUE}66, transparent)`,
  },
  ruleBottom: {
    position:   "absolute",
    bottom:     0,
    left:       0,
    right:      0,
    height:     "1px",
    background: `linear-gradient(90deg, transparent, ${BLUE}66, transparent)`,
  },
  header: {
    textAlign:    "center",
    marginBottom: "52px",
    position:     "relative",
    zIndex:       10,
  },
  eyebrow: {
    fontFamily:    "'Playfair Display', serif",
    fontStyle:     "italic",
    fontSize:      "12px",
    color:         BLUE,
    letterSpacing: "0.4em",
    textTransform: "uppercase",
    margin:        "0 0 10px",
  },
  title: {
    fontFamily:    "'Bebas Neue', sans-serif",
    fontStyle:     "italic",
    fontSize:      "clamp(52px, 8vw, 80px)",
    color:         CREAM,
    letterSpacing: "0.08em",
    margin:        0,
    lineHeight:    1,
    textShadow:    `0 0 60px ${BLUE}26`,
  },
  scene: {
    width:             "100%",
    height:            "400px",
    display:           "flex",
    alignItems:        "center",
    justifyContent:    "center",
    perspective:       "1200px",
    perspectiveOrigin: "50% 50%",
    cursor:            "grab",
  },
  carousel: {
    width:            "260px",
    height:           "320px",
    position:         "relative",
    transformStyle:   "preserve-3d",
  },
  slide: {
    position:     "absolute",
    width:        "260px",
    height:       "320px",
    top:          0,
    left:         0,
    borderRadius: "12px",
    overflow:     "hidden",
    border:       `1px solid ${BLUE}40`,
  },
  img: {
    width:      "100%",
    height:     "100%",
    objectFit:  "cover",
    display:    "block",
    filter:     "brightness(0.84) contrast(1.08) saturate(0.9)",
  },
  sheen: {
    position:      "absolute",
    inset:         0,
    background:    "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 45%, rgba(0,0,0,0.4) 100%)",
    pointerEvents: "none",
  },
  bottomFade: {
    position:      "absolute",
    bottom:        0,
    left:          0,
    right:         0,
    height:        "130px",
    background:    "linear-gradient(transparent, rgba(0,0,0,0.92))",
    pointerEvents: "none",
  },

  cardLabelWrap: {
    position:      "absolute",
    bottom:        "14px",
    left:          "14px",
    right:         "14px",
    pointerEvents: "none",
  },
  cardLabel: {
    fontFamily:    "'Bebas Neue', sans-serif",
    fontStyle:     "italic",
    fontSize:      "24px",
    color:         CREAM,
    letterSpacing: "0.07em",
    textTransform: "uppercase",
    lineHeight:    1,
  },
  corner: {
    position:      "absolute",
    width:         "34px",
    height:        "34px",
    pointerEvents: "none",
  },
  cornerTR: {
    top:          0,
    right:        0,
    borderTop:    `1.5px solid ${BLUE}b0`,
    borderRight:  `1.5px solid ${BLUE}b0`,
    borderRadius: "0 12px 0 0",
  },
  cornerBL: {
    bottom:       0,
    left:         0,
    borderBottom: `1.5px solid ${BLUE}b0`,
    borderLeft:   `1.5px solid ${BLUE}b0`,
    borderRadius: "0 0 0 12px",
  },
  dotsRow: {
    display:       "flex",
    gap:           "7px",
    marginTop:     "52px",
    alignItems:    "center",
  },
  dot: {
    height:       "6px",
    borderRadius: "3px",
    transition:   "all 0.4s cubic-bezier(0.34,1.56,0.64,1)",
  },
};