import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { RFQ_CTA_HREF } from "@/modules/navigation/data/navigation";
import AnnouncementTicker from "../AnnouncementTicker";
import DesktopMegaMenu from "../DesktopMegaMenu/DesktopMegaMenu";
import HeaderSearch from "../HeaderSearch";
import WebMenuHidden from "../WebMenuHidden/WebMenuHidden";

type CorporateStaticHeaderProps = {
  /** When true, header slides up (unless mega menu is open). */
  scrollHidden?: boolean;
};

const CorporateStaticHeader: React.FC<CorporateStaticHeaderProps> = ({
  scrollHidden = false,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const containerRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current != null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const toggleDropdown = useCallback(
    (dropdown: string | null) => {
      clearTimer();
      setOpenDropdown((prev) => (prev === dropdown ? null : dropdown));
    },
    [clearTimer],
  );

  const setOpenWithIntent = useCallback(
    (dropdown: string | null, delay = 0) => {
      clearTimer();
      if (delay === 0) {
        setOpenDropdown(dropdown);
      } else {
        timerRef.current = setTimeout(() => {
          setOpenDropdown(dropdown);
          timerRef.current = null;
        }, delay);
      }
    },
    [clearTimer],
  );

  useEffect(() => () => clearTimer(), [clearTimer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        openDropdown &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [openDropdown]);

  // Body class and scroll management
  useEffect(() => {
    if (openDropdown) {
      document.body.classList.add("megaMenuActive");
      document.body.style.overflow = "hidden";
    } else {
      document.body.classList.remove("megaMenuActive");
      document.body.style.overflow = "";
    }
    return () => {
      document.body.classList.remove("megaMenuActive");
      document.body.style.overflow = "";
    };
  }, [openDropdown]);

  const hideOnScroll = scrollHidden && !openDropdown;

  return (
    <>
      {/* Skip-to-content link — first focusable element for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus-outline"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById("main-content");
          if (main) {
            main.focus({ preventScroll: true });
            main.scrollIntoView({ behavior: "instant", block: "start" });
          }
        }}
      >
        Skip to main content
      </a>

      {/* Backdrop Overlay */}
      <div
        className={`fixed inset-0 z-[9990] bg-black/40 transition-opacity duration-300 ${
          openDropdown
            ? "opacity-100 pointer-events-auto"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpenDropdown(null)}
        aria-hidden="true"
      />

      <header
        className={`fixed inset-x-0 top-0 z-[9999] hidden bg-white shadow-1 transition-transform duration-300 ease-out lg:block ${
          hideOnScroll
            ? "-translate-y-full pointer-events-none"
            : "translate-y-0"
        }`}
        ref={containerRef}
      >
        {/* z-10: nav + mega menus must stack above the ticker (later sibling) */}
        <div className="mx-auto w-full max-w-[1470px] relative z-10">
          {/* Decorative strip (height: --strip-height) */}
          <div
            className="corp-header-strip mx-auto w-full max-w-[1430px]"
            aria-hidden
          />
          <div className="pane--static-header-container relative w-full">
            <WebMenuHidden />
            <div className="pane--static-header overflow-visible">
              <div className="mx-auto flex h-[var(--secondary-nav-height)] w-full max-w-[1430px] items-center justify-between gap-6 px-6 xl:gap-10 xl:px-10">
                <div className="pane--static-header-logo">
                  <div className="module-logo">
                    <Link to="/" className="module-logo__link">
                      <span className="module-logo__text font-heading text-[3rem] font-semibold tracking-tight text-[#243a4f] lowercase xl:text-[3.5rem] 2xl:text-[3.75rem]">
                        kattali textile limited
                      </span>
                    </Link>
                  </div>
                </div>
                <div className="pane--static-nav ml-auto flex min-w-0 shrink items-center gap-2 overflow-visible xl:gap-4">
                  <DesktopMegaMenu
                    openDropdown={openDropdown}
                    setOpenDropdown={setOpenDropdown}
                    toggleDropdown={toggleDropdown}
                    setOpenWithIntent={setOpenWithIntent}
                    containerRef={containerRef}
                  />
                  <Link
                    to={RFQ_CTA_HREF}
                    onClick={() => setOpenDropdown(null)}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#243a4f] px-6 py-2.5 font-body text-[1.6rem] font-semibold leading-none text-white transition-colors hover:bg-[#1a2c3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                  >
                    Get a Quote
                  </Link>
                  <div className="search-container shrink-0">
                    <HeaderSearch />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {location.pathname === "/" && (
            <AnnouncementTicker isHidden={!!openDropdown} />
          )}
        </div>
      </header>
    </>
  );
};

export default CorporateStaticHeader;
