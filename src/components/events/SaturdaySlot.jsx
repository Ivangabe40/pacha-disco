import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar, Music, Snowflake, ArrowRight } from "lucide-react";
import { getDisplayDate, hasConfirmedEventTime } from "@/lib/eventDisplay";

const GOLD = "#C9A84C";

// Espacio propio de la noche del sábado. Si el evento todavía no existe,
// muestra un marco festivo de "próximamente" en lugar de la tarjeta.
export default function SaturdaySlot({ event }) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-7 md:py-12">
      <div className="flex items-center gap-3 mb-5">
        <Snowflake size={16} style={{ color: GOLD }} />
        <h2
          className="text-base md:text-2xl font-black text-white uppercase tracking-wide"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Noche del Sábado
        </h2>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${GOLD}80, transparent)` }} />
      </div>

      {event ? (
        <Link
          to={createPageUrl(`EventDetail?id=${event.id}`)}
          className="group block rounded-2xl overflow-hidden transition-transform active:scale-[0.99]"
          style={{ background: "#0e0e0e", border: `1px solid ${GOLD}59`, boxShadow: "0 0 40px rgba(201,168,76,0.08)" }}
        >
          <div className="flex flex-col md:flex-row md:items-stretch">
            <div className="w-full md:w-72 shrink-0 aspect-[4/5] md:aspect-auto" style={{ background: "#000" }}>
              {event.flyer_url ? (
                <img
                  src={event.flyer_url}
                  alt={`Flyer: ${event.title}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover md:object-contain"
                />
              ) : event.video_url ? (
                <video src={event.video_url} className="w-full h-full object-cover" autoPlay loop muted playsInline />
              ) : (
                <div className="w-full h-full min-h-[220px] flex items-center justify-center">
                  <Music size={36} style={{ color: "#7a2020" }} />
                </div>
              )}
            </div>

            <div className="p-5 md:p-8 flex flex-col justify-center gap-3">
              <span
                className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest font-condensed"
                style={{ background: `${GOLD}1f`, border: `1px solid ${GOLD}66`, color: GOLD }}
              >
                <Snowflake size={11} /> Sábado
              </span>

              <h3
                className="text-2xl md:text-4xl font-black text-white uppercase leading-none tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {event.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-gray-300 font-condensed"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <Calendar size={12} style={{ color: GOLD }} />
                  <span className="capitalize">{format(getDisplayDate(event), "EEEE d 'de' MMMM", { locale: es })}</span>
                </span>
                {hasConfirmedEventTime(event) && (
                  <span className="px-3 py-1.5 rounded-full text-xs text-gray-300 font-condensed"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {format(getDisplayDate(event), "HH:mm")}hs
                  </span>
                )}
                {event.genres && (
                  <span className="px-3 py-1.5 rounded-full text-xs text-gray-300 font-condensed"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {event.genres}
                  </span>
                )}
              </div>

              {event.djs && (
                <p className="text-gray-500 text-sm">
                  Con: <span className="text-white font-semibold">{event.djs}</span>
                </p>
              )}

              <span
                className="inline-flex w-fit items-center gap-2 mt-1 px-5 py-2.5 rounded-xl text-xs font-black tracking-widest uppercase font-condensed"
                style={{ background: `linear-gradient(135deg, ${GOLD}, #E8C97A)`, color: "#0A0A0A" }}
              >
                Ver evento <ArrowRight size={13} />
              </span>
            </div>
          </div>
        </Link>
      ) : (
        <div
          className="rounded-2xl px-5 py-9 md:py-12 text-center"
          style={{
            border: `1px dashed ${GOLD}59`,
            background: "radial-gradient(ellipse at top, rgba(201,168,76,0.07), transparent 70%)",
          }}
        >
          <Snowflake size={30} className="mx-auto mb-3" style={{ color: GOLD, opacity: 0.7 }} />
          <p className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
            Próximamente
          </p>
          <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
            La noche del sábado se anuncia en breve. Seguinos en redes para enterarte primero.
          </p>
        </div>
      )}
    </section>
  );
}