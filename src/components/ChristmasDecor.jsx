import { useMemo } from "react";

const FLAKES = 26;

// Nieve decorativa fija sobre toda la interfaz (no bloquea clics).
export default function ChristmasDecor() {
  const flakes = useMemo(
    () =>
      Array.from({ length: FLAKES }, (_, i) => ({
        left: (i * 37 + 11) % 100,
        size: 3 + ((i * 5) % 7),
        duration: 11 + ((i * 13) % 12),
        delay: -((i * 17) % 20),
        opacity: 0.22 + (i % 4) * 0.14,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true" style={{ zIndex: 45 }}>
      <style>{`
        @keyframes pacha-snow {
          0%   { transform: translate3d(0, -12vh, 0); }
          50%  { transform: translate3d(16px, 48vh, 0); }
          100% { transform: translate3d(-10px, 112vh, 0); }
        }
      `}</style>
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            top: 0,
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            borderRadius: "50%",
            background: "#ffffff",
            opacity: f.opacity,
            willChange: "transform",
            animation: `pacha-snow ${f.duration}s linear ${f.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}