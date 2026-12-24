import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createLazyIcon } from "@/lib/lucide-icons";
import {
  buildSiteSearchEntries,
  NAVIGATION_ITEMS,
  searchSiteEntries,
} from "@/modules/navigation/data/navigation";

const Search = createLazyIcon("Search");
const X = createLazyIcon("X");

const HeaderSearch: React.FC = () => {
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const instanceId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const mobilePanelId = `header-search-panel-${instanceId}`;
  const desktopPanelId = `header-search-desktop-panel-${instanceId}`;
  const mobileInputId = `header-search-input-${instanceId}`;
  const desktopInputId = `header-search-desktop-input-${instanceId}`;
  const tooltipId = `search-tip-${instanceId}`;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const entries = useMemo(() => buildSiteSearchEntries(NAVIGATION_ITEMS), []);

  const filtered = useMemo(
    () => searchSiteEntries(query, entries, 8),
    [query, entries],
  );

  const submit = () => {
    const q = query.trim();
    if (!q) return;
    navigate(`/newsroom/stories?q=${encodeURIComponent(q)}`);
    setOpen(false);
    setQuery("");
  };

  const navigateToSuggestion = (href: string) => {
    navigate(href);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={rootRef} className="relative flex shrink-0 items-center">
      <div
        className={`nav--desktop--search_container ${open ? "" : "closed"}`}
        aria-describedby={tooltipId}
      >
        <label
          className="nav--desktop--search_container--text module-search_text sr-only"
          htmlFor={open ? mobileInputId : undefined}
        >
          Search query
        </label>
        <button
          ref={toggleBtnRef}
          type="button"
          aria-expanded={open}
          aria-controls={`${mobilePanelId} ${desktopPanelId}`}
          aria-haspopup="true"
          aria-label={open ? "Close search" : "Click to open search"}
          onClick={() => setOpen((v) => !v)}
          className="nav--desktop--search_container--btn flex h-12 w-12 min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-neutral-900 transition hover:bg-neutral-100/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 lg:h-[56.9px] lg:w-[52.8px] lg:min-h-0 lg:min-w-0"
        >
          <span className="button_text inline-flex" aria-hidden>
            <React.Suspense
              fallback={
                <span className="h-7 w-7 sm:h-8 sm:w-8 lg:h-[28px] lg:w-[28px]" />
              }
            >
              {open ? (
                <X
                  className="h-7 w-7 sm:h-8 sm:w-8 lg:h-[28px] lg:w-[28px]"
                  strokeWidth={2.5}
                />
              ) : (
                <Search
                  className="h-7 w-7 sm:h-8 sm:w-8 lg:h-[28px] lg:w-[28px]"
                  strokeWidth={2.5}
                />
              )}
            </React.Suspense>
          </span>
        </button>

        {open && (
          <fieldset className="m-0 min-w-0 border-0 p-0">
            <legend className="sr-only">search</legend>

            {/* Mobile / tablet panel (full-width under sticky header) */}
            <div
              id={mobilePanelId}
              data-testid="header-search-mobile-panel"
              className="fixed left-0 right-0 z-[10020] max-w-[100vw] border-b border-neutral-200 bg-white px-4 pb-4 pt-3 shadow-md lg:hidden"
              role="search"
              style={{
                top: "calc(var(--strip-height) + var(--mobile-nav-height))",
              }}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
                className="rounded-[18px] border-[4px] border-black bg-white p-1"
              >
                <div className="flex items-center">
                  <input
                    id={mobileInputId}
                    name="SearchTerm"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search"
                    maxLength={256}
                    title="Search query"
                    aria-label="Search site"
                    className="min-w-0 flex-1 border-0 bg-transparent px-4 py-3 text-body-lg text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-3 text-neutral-900 hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
                    aria-label="Submit search"
                  >
                    <React.Suspense fallback={<span className="h-8 w-8" />}>
                      <Search className="h-8 w-8" strokeWidth={2} />
                    </React.Suspense>
                  </button>
                </div>
              </form>
              {filtered.length > 0 && (
                <ul className="mt-3 max-h-[min(48vh,16rem)] overflow-y-auto border-t border-neutral-100 pt-2 text-caption">
                  {filtered.map((item) => (
                    <li key={`${item.href}-${item.label}`}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-2 rounded px-2 py-2 text-left text-neutral-800 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
                        onClick={() => navigateToSuggestion(item.href)}
                      >
                        <span className="font-medium">{item.label}</span>
                        <span className="text-overline text-neutral-500">
                          {item.section}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Desktop panel */}
            <div
              id={desktopPanelId}
              data-testid="header-search-desktop-panel"
              className="absolute right-0 top-full z-[10001] mt-2 hidden w-[min(36rem,calc(100vw-2rem))] max-w-[calc(100vw-1rem)] rounded-lg border border-neutral-200 bg-white p-4 shadow-2 lg:block"
              role="search"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
                className="flex gap-2"
              >
                <input
                  id={desktopInputId}
                  name="SearchTerm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  maxLength={256}
                  title="Search query"
                  aria-label="Search site"
                  className="nav--desktop--search_container--input min-w-0 flex-1 rounded-md border border-neutral-200 px-3 py-2 text-body text-neutral-900 placeholder:text-neutral-500 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/30"
                  autoFocus
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-neutral-900 px-4 py-2 text-caption font-medium text-white hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
                >
                  Go
                </button>
              </form>
              {filtered.length > 0 && (
                <ul className="mt-3 max-h-[min(48vh,28rem)] overflow-y-auto border-t border-neutral-100 pt-2 text-caption">
                  {filtered.map((item) => (
                    <li key={`${item.href}-${item.label}`}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-neutral-700 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
                        onClick={() => navigateToSuggestion(item.href)}
                      >
                        <span className="font-medium text-neutral-900">
                          {item.label}
                        </span>
                        <span className="text-overline text-neutral-500">
                          {item.section}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </fieldset>
        )}
      </div>
      <span
        id={tooltipId}
        className="tooltip sr-only"
        role="tooltip"
        aria-hidden="true"
        aria-label="Search"
      >
        Search
      </span>
    </div>
  );
};

export default HeaderSearch;
