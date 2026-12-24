import { stockHero } from "@/data/stockImages";
import { createLazyIcon } from "@/lib/lucide-icons";
import { RFQ_CTA_HREF } from "@/modules/navigation/data/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import React, {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Link, useLocation } from "react-router-dom";
import Image from "../../media/Image";

const Play = createLazyIcon("Play");
const Pause = createLazyIcon("Pause");

interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  headline: string;
  subline: string;
}

const COMMERCIAL_PROOF = "Woven garment manufacturing · Chattogram";

/** Soft ease-out — long deceleration for hero crossfades. */
const HERO_EASE = [0.16, 1, 0.28, 1] as const;
/** One-time hero reveal on load (left → right). */
const HERO_ENTER_EASE = [0.22, 1, 0.36, 1] as const;
/** Horizontal drift (px) for slide change: enter from left, exit to right. */
const HERO_SLIDE_X = 48;

/** Hero photo: crisp by default, subtle editorial focus pull on hover. */
const HERO_IMAGE_HOVER =
  "origin-center scale-100 transition-transform duration-700 ease-out group-hover/hero:scale-[1.02] motion-reduce:scale-100 motion-reduce:transition-none";

const SLIDES: HeroSlide[] = [
  {
    id: "supply-chain",
    src: stockHero.logistics,
    alt: "Illustrative global logistics and garment supply chain",
    headline: "Power your apparel production.",
    subline:
      "End-to-end garment manufacturing built for the demands of global trade.",
  },
  {
    id: "ktl-facility",
    src: stockHero.facility,
    alt: "Kattali Textile Limited factory exterior in Chittagong, Bangladesh, with warehouse buildings, loading area, and company signage",
    headline: "Where capacity meets craftsmanship.",
    subline:
      "Explore KTL’s garment manufacturing facility and production capabilities in Chattogram.",
  },
  {
    id: "trusted-brands",
    src: stockHero.manufacturing,
    alt: "Illustrative garment manufacturing operations",
    headline: "Elevating garment manufacturing standards.",
    subline:
      "From sampling to shipment, explore our apparel manufacturing capabilities.",
  },
  {
    id: "sustainability",
    src: stockHero.fabric,
    alt: "Illustrative textile production and fabric",
    headline: "Woven with care. For people and planet.",
    subline:
      "Explore our sustainability commitments and manufacturing practices.",
  },
];

const EnhancedHero: React.FC = () => {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const isHome = pathname === "/";
  const [currentSlide, setCurrentSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState<string[]>([]);
  const [isAutoPlay, setIsAutoPlay] = useState(!reduceMotion);
  const [isHovered, setIsHovered] = useState(false);
  // Track the live region announcement text separately so screen readers
  // pick up every change, even between identical headline strings.
  const [announcement, setAnnouncement] = useState("");
  const sectionRef = useRef<HTMLElement>(null);

  // FIXED: Static array — no dependencies, so useMemo adds no value.
  // Moved to module-level constant instead.
  const slides = SLIDES;

  const goToSlide = useCallback(
    (index: number, pauseAutoPlay = false) => {
      setCurrentSlide(index);
      setAnnouncement(
        `Slide ${index + 1} of ${slides.length}: ${slides[index].headline}`,
      );
      if (pauseAutoPlay) setIsAutoPlay(false);
    },
    [slides],
  );

  const goToPrev = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length, true);
  }, [currentSlide, goToSlide, slides.length]);

  const goToNext = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length, true);
  }, [currentSlide, goToSlide, slides.length]);

  // Keyboard navigation: left/right arrows when focus is inside the hero
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNext();
      }
    };

    section.addEventListener("keydown", handleKeyDown);
    return () => section.removeEventListener("keydown", handleKeyDown);
  }, [goToPrev, goToNext]);

  useEffect(() => {
    if (reduceMotion) setIsAutoPlay(false);
  }, [reduceMotion]);

  // Auto-advance
  useEffect(() => {
    if (!isAutoPlay || isHovered) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % slides.length;
        setAnnouncement(
          `Slide ${next + 1} of ${slides.length}: ${slides[next].headline}`,
        );
        return next;
      });
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoPlay, isHovered, slides]);

  // Preload every hero frame so crossfades are not fighting remote image fetch
  // (only slide 0 was priority/eager before; new slides mounted mid-transition).
  useEffect(() => {
    for (const slide of slides) {
      // `Image` is the React component import — use the global HTMLImageElement ctor.
      const img = new window.Image();
      img.src = slide.src;
    }
  }, [slides]);

  const activeSlide = slides[currentSlide];
  const useFacilityFallback = failedSlides.includes(activeSlide.id);
  const activeImage = useFacilityFallback
    ? stockHero.facility
    : activeSlide.src;
  const activeAlt = useFacilityFallback
    ? "Kattali Textile Limited factory exterior in Chattogram"
    : activeSlide.alt;

  const heroFade = reduceMotion
    ? { duration: 0.2 }
    : { duration: 1.2, ease: HERO_EASE };

  const imageMotionInitial = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, x: -HERO_SLIDE_X };
  const imageMotionAnimate = reduceMotion
    ? { opacity: 1 }
    : { opacity: 1, x: 0 };
  const imageMotionExit = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, x: HERO_SLIDE_X };

  const copyMotionInitial = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, x: -HERO_SLIDE_X * 0.65 };
  const copyMotionAnimate = reduceMotion
    ? { opacity: 1 }
    : { opacity: 1, x: 0 };
  const copyMotionExit = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, x: HERO_SLIDE_X * 0.65 };

  const heroEnterTransition = reduceMotion
    ? { duration: 0.01 }
    : { duration: 0.6, ease: HERO_ENTER_EASE };

  return (
    // tabIndex makes the section focusable so keyboard listeners fire reliably
    <section
      ref={sectionRef}
      tabIndex={-1}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={(event) => {
        if (
          !(
            event.target instanceof HTMLElement &&
            event.target.closest("[data-rotation-control]")
          )
        ) {
          setIsAutoPlay(false);
        }
      }}
      aria-roledescription="carousel"
      aria-label="Kattali Textile Limited highlights"
      className={
        isHome
          ? "bg-white pb-6 pt-[calc(var(--site-header-height-mobile-with-ticker)+1.2rem)] lg:pb-8 lg:pt-[calc(var(--site-header-height-desktop-with-ticker)+1.6rem)]"
          : "bg-white pb-6 pt-[calc(var(--site-header-height-mobile)+1.2rem)] lg:pb-8 lg:pt-[calc(var(--site-header-height-desktop)+1.6rem)]"
      }
    >
      {/* Live region: announces slide changes to screen readers */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>

      <motion.div
        className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12"
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={heroEnterTransition}
      >
        {/*
          Unified responsive hero stage:
          - Single H1 in DOM across all viewports (fixes duplicate H1 defect)
          - Bounded height fits hero + controls cleanly above the fold without CLS
          - Preserves KTL's architectural bottom-right curve while letting photography breathe
        */}
        <div className="group/hero relative aspect-[4/5] sm:aspect-[16/9] max-h-[680px] flex min-h-[460px] w-full flex-col justify-end overflow-hidden rounded-2xl rounded-br-[56px] bg-[#0f1d2b] sm:min-h-[480px] lg:h-[clamp(460px,calc(var(--site-header-height-desktop-with-ticker)-3.2rem),600px)] lg:justify-center lg:rounded-3xl lg:rounded-br-[120px]">
          {/* Photographic backdrop */}
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={activeSlide.id}
              initial={imageMotionInitial}
              animate={imageMotionAnimate}
              exit={imageMotionExit}
              transition={heroFade}
              className="absolute inset-0 z-10 [backface-visibility:hidden]"
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${currentSlide + 1} of ${slides.length}: ${activeSlide.headline}`}
            >
              <Image
                key={activeImage}
                src={activeImage}
                alt={activeAlt}
                onError={() => {
                  if (activeImage !== stockHero.facility) {
                    setFailedSlides((previous) =>
                      previous.includes(activeSlide.id)
                        ? previous
                        : [...previous, activeSlide.id],
                    );
                  }
                }}
                priority={currentSlide === 0}
                eager
                sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 4rem), min(1440px, calc(100vw - 6rem))"
                className={`${HERO_IMAGE_HOVER} h-full w-full object-cover object-center`}
                fit="cover"
              />
              {/* Directional maritime-navy scrim: high contrast for copy while keeping right-side photography vivid */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b1622]/95 via-[#0f1d2b]/70 to-[#0f1d2b]/20 lg:bg-gradient-to-r lg:from-[#0b1622]/92 lg:via-[#142433]/72 lg:to-[#142433]/15"
              />
            </motion.div>
          </AnimatePresence>

          {/* Editorial copy stack (max 4 elements: eyebrow, headline, subline, CTAs) */}
          <div className="relative z-20 flex w-full flex-col justify-end px-6 pb-8 pt-24 sm:px-10 sm:pb-10 lg:max-w-[66rem] lg:justify-center lg:px-14 lg:py-12 xl:px-16">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={activeSlide.id}
                initial={copyMotionInitial}
                animate={copyMotionAnimate}
                exit={copyMotionExit}
                transition={heroFade}
                className="flex flex-col items-start text-left"
              >
                <p className="mb-4 border-l-2 border-amber-300 pl-3 text-[1.25rem] font-semibold tracking-[0.06em] text-amber-300 sm:text-[1.35rem]">
                  {COMMERCIAL_PROOF}
                </p>

                <div className="max-w-[min(100%,60rem)]">
                  {isHome ? (
                    <h1 className="text-[clamp(2.6rem,3.9vw,4.8rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white text-wrap">
                      {activeSlide.headline}
                    </h1>
                  ) : (
                    <h2 className="text-[clamp(2.6rem,3.9vw,4.8rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white text-wrap">
                      {activeSlide.headline}
                    </h2>
                  )}
                </div>

                <p className="mt-4 max-w-[46ch] text-[1.5rem] font-normal leading-relaxed text-slate-100/95 sm:mt-5 sm:text-[1.65rem]">
                  {activeSlide.subline}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8">
                  <Link
                    to={RFQ_CTA_HREF}
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg bg-amber-300 px-6 py-3 text-[1.55rem] font-bold text-slate-950 transition-[background-color,transform] duration-150 hover:bg-amber-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1622]"
                  >
                    Get a Quote
                  </Link>
                  <Link
                    to="/products"
                    aria-label="View Catalogue, all products"
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg border border-white/65 bg-[#0b1622]/45 px-6 py-3 text-[1.55rem] font-semibold text-white backdrop-blur-sm transition-[background-color,border-color,transform] duration-150 hover:border-white hover:bg-[#0b1622]/75 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1622]"
                  >
                    View Catalogue
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Integrated above-the-fold controls bar (anchored bottom-right on desktop, full-width footer bar on mobile) */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-[#0b1622]/75 px-6 py-2.5 backdrop-blur-md sm:px-10 lg:absolute lg:bottom-6 lg:right-14 lg:w-auto lg:justify-end lg:gap-4 lg:rounded-full lg:border lg:border-white/20 lg:bg-[#0b1622]/75 lg:px-4 lg:py-1.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                data-rotation-control
                onClick={() => setIsAutoPlay((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-3 text-[1.35rem] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                aria-label={isAutoPlay ? "Pause slideshow" : "Play slideshow"}
                aria-pressed={!isAutoPlay}
              >
                <Suspense
                  fallback={
                    <span className="inline-block h-4 w-4" aria-hidden="true" />
                  }
                >
                  {isAutoPlay ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                </Suspense>
                <span>{isAutoPlay ? "Pause" : "Play"}</span>
              </button>

              <span className="text-[1.3rem] font-medium tabular-nums text-slate-200">
                Slide {currentSlide + 1} of {slides.length}
              </span>
            </div>

            {/* Slide picker dots with 44x44px tap targets */}
            <div
              role="group"
              aria-label="Slide controls"
              className="flex items-center"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${index + 1} of ${slides.length}: ${slide.headline}`}
                  aria-pressed={index === currentSlide}
                  onClick={() => goToSlide(index, true)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? "w-7 bg-amber-300"
                        : "w-2.5 bg-white/45 hover:bg-white/75"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default EnhancedHero;
