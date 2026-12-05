import { useState, useEffect, useRef } from "react";
import { X, Volume2, VolumeX } from "lucide-react";

const VIDEO_URL =
  "https://base44.app/api/apps/69ad4033370fdc9f9fe8b117/files/mp/public/69ad4033370fdc9f9fe8b117/ab3bc0e919540630c165981d94f60891_pacha-video-flyer.mp4";

const SEEN_KEY = "pacha_intro_video_seen";

export default function IntroVideoFlyer() {
  const [visible, setVisible] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem(SEEN_KEY, "1");
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute("src");
    }
  };

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    if (!el.muted) el.play().catch(() => {});
    setMuted(el.muted);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center"
      style={{ background: "#000" }}
      role="dialog"
      aria-modal="true"
      aria-label="Video flyer Pachá"
    >
      <video
        ref={videoRef}
        src={VIDEO_URL}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={close}
        className="w-full h-full object-contain"
        style={{ background: "#000" }}
      />

      {/* Cerrar */}
      <button
        onClick={close}
        aria-label="Cerrar video"
        className="absolute flex items-center justify-center rounded-full active:scale-90 transition-transform"
        style={{
          top: "calc(env(safe-area-inset-top, 0px) + 14px)",
          right: 14,
          width: 40,
          height: 40,
          background: "rgba(0,0,0,0.6)",
          border: "1px solid rgba(255,255,255,0.25)",
          backdropFilter: "blur(8px)",
          touchAction: "manipulation",
        }}
      >
        <X size={20} className="text-white" />
      </button>

      {/* Sonido */}
      <button
        onClick={toggleSound}
        aria-label={muted ? "Activar sonido" : "Silenciar"}
        className="absolute flex items-center justify-center rounded-full active:scale-90 transition-transform"
        style={{
          bottom: "calc(env(safe-area-inset-bottom, 0px) + 20px)",
          right: 14,
          width: 40,
          height: 40,
          background: "rgba(0,0,0,0.55)",
          border: "1px solid rgba(255,255,255,0.25)",
          backdropFilter: "blur(8px)",
          touchAction: "manipulation",
        }}
      >
        {muted ? <VolumeX size={18} className="text-white" /> : <Volume2 size={18} className="text-white" />}
      </button>
    </div>
  );
}