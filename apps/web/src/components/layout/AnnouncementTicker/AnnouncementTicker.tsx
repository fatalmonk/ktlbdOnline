import React, { useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { announcementTicker } from "@/data/announcementTicker";

interface AnnouncementTickerProps {
  isHidden?: boolean;
}

const AnnouncementTicker: React.FC<AnnouncementTickerProps> = ({
  isHidden,
}) => {
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const effectivePaused = paused || Boolean(reduceMotion);
  const text = useMemo(() => announcementTicker.lines.join("   ·   "), []);

  return (
    <section
      className={`relative z-0 flex w-full items-center bg-amber-300 text-slate-950 transition-all duration-300 ${
        isHidden
          ? "invisible h-0 opacity-0 overflow-hidden"
          : "visible h-[var(--ticker-height)] opacity-100"
      }`}
      aria-label="News and announcements"
    >
      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        disabled={Boolean(reduceMotion)}
        aria-label={
          reduceMotion
            ? "News ticker animation disabled"
            : paused
              ? "Play news ticker"
              : "Pause news ticker"
        }
        aria-pressed={effectivePaused}
        className="z-10 flex h-[44px] w-[44px] min-h-[44px] min-w-[44px] shrink-0 items-center justify-center bg-red-600 text-[1.4rem] font-semibold text-white outline-none transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      >
        <span aria-hidden="true">{effectivePaused ? "▶" : "❚❚"}</span>
      </button>
      <Link
        to={announcementTicker.badgeHref}
        className="hidden h-full min-h-[44px] shrink-0 items-center border-l border-white/25 bg-red-600 px-3.5 font-body text-[1.5rem] font-semibold leading-none text-white outline-none transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:inline-flex"
      >
        <span className="whitespace-nowrap">
          {announcementTicker.badgeLabel}
        </span>
      </Link>
      <div
        tabIndex={reduceMotion ? 0 : undefined}
        aria-label={
          reduceMotion ? "Announcements, scroll horizontally" : undefined
        }
        style={
          reduceMotion ? { maskImage: "none", overflowX: "auto" } : undefined
        }
        className="announcement-ticker-mask relative flex h-full min-h-0 min-w-0 flex-1 items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]"
      >
        <div
          className="announcement-ticker-track announcement-ticker-typography flex h-full min-h-0 w-max shrink-0 flex-nowrap items-center font-body text-[1.5rem] font-medium leading-none text-slate-950 animate-announcement-marquee md:text-[1.6rem]"
          style={{ animationPlayState: effectivePaused ? "paused" : "running" }}
        >
          {/* No flex gap — gap breaks translateX(-50%) seamless loop; use trailing padding on each copy */}
          <span className="inline-block shrink-0 whitespace-nowrap pl-4 pr-12 sm:pr-16">
            {text}
          </span>
          <span
            className="inline-block shrink-0 whitespace-nowrap pr-12 sm:pr-16"
            aria-hidden="true"
          >
            {text}
          </span>
        </div>
      </div>
    </section>
  );
};

export default AnnouncementTicker;
