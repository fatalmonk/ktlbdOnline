import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "../media/Image";

gsap.registerPlugin(ScrollTrigger);

interface LeadershipPortraitProps {
  name: string;
  initials: string;
}

const LeadershipPortrait = ({ name, initials }: LeadershipPortraitProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const overlay = overlayRef.current;
    if (!root || !overlay) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(overlay, {
        y: 26,
        autoAlpha: 0,
        duration: 1.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 overflow-hidden bg-[#06303a]"
    >
      <Image
        src="/assets/placeholders/portrait-placeholder.svg"
        alt={name}
        className="absolute inset-0 h-full w-full object-cover object-[center_22%] origin-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        fit="cover"
        sizes="(min-width:1024px) 22vw, 42vw"
      />
      <div
        ref={overlayRef}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <span className="mb-4 h-px w-16 bg-[#ffce00]/70" />
        <span
          aria-hidden="true"
          className="relative select-none text-[4.5rem] font-black leading-none tracking-tight text-white/95 transition-transform duration-700 ease-out group-hover:scale-105 sm:text-[5.5rem] lg:text-[6.5rem]"
          style={{ fontFamily: '"Outfit", "Poppins", system-ui, sans-serif' }}
        >
          <span
            aria-hidden="true"
            className="absolute -left-2 -top-2 text-white/20"
          >
            {initials}
          </span>
          {initials}
        </span>
        <span className="mt-4 h-px w-24 bg-white/25" />
      </div>
    </div>
  );
};

export default LeadershipPortrait;
