import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import HeaderSearch from "./HeaderSearch";

function LocationEcho() {
  const location = useLocation();
  return (
    <div data-testid="location-echo">
      {location.pathname}
      {location.search}
    </div>
  );
}

function renderHeaderSearch(initialEntry = "/") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <HeaderSearch />
      <Routes>
        <Route path="*" element={<LocationEcho />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("HeaderSearch", () => {
  it("submits 'denim' via desktop Go button and preserves ?q= on /newsroom/stories", async () => {
    const user = userEvent.setup();
    renderHeaderSearch();

    await user.click(
      screen.getByRole("button", { name: /click to open search/i }),
    );

    const desktopPanel = screen.getByTestId("header-search-desktop-panel");
    const input = within(desktopPanel).getByRole("textbox", {
      name: /search site/i,
    });
    await user.type(input, "denim");

    expect(
      within(desktopPanel).getByRole("button", { name: /denims/i }),
    ).toBeInTheDocument();

    await user.click(
      within(desktopPanel).getByRole("button", { name: /^go$/i }),
    );

    expect(screen.getByTestId("location-echo")).toHaveTextContent(
      "/newsroom/stories?q=denim",
    );
  });

  it("submits 'investor' via Enter key on desktop and preserves ?q= on /newsroom/stories", async () => {
    const user = userEvent.setup();
    renderHeaderSearch();

    await user.click(
      screen.getByRole("button", { name: /click to open search/i }),
    );

    const desktopPanel = screen.getByTestId("header-search-desktop-panel");
    const input = within(desktopPanel).getByRole("textbox", {
      name: /search site/i,
    });
    await user.type(input, "investor{Enter}");

    expect(screen.getByTestId("location-echo")).toHaveTextContent(
      "/newsroom/stories?q=investor",
    );
  });

  it("submits 'denim' via mobile submit button and shows matching suggestions", async () => {
    const user = userEvent.setup();
    renderHeaderSearch();

    await user.click(
      screen.getByRole("button", { name: /click to open search/i }),
    );

    const mobilePanel = screen.getByTestId("header-search-mobile-panel");
    const input = within(mobilePanel).getByRole("textbox", {
      name: /search site/i,
    });
    await user.type(input, "denim");

    expect(
      within(mobilePanel).getByRole("button", { name: /denims/i }),
    ).toBeInTheDocument();

    await user.click(
      within(mobilePanel).getByRole("button", { name: /submit search/i }),
    );

    expect(screen.getByTestId("location-echo")).toHaveTextContent(
      "/newsroom/stories?q=denim",
    );
  });

  it("navigates directly when clicking a matching suggestion", async () => {
    const user = userEvent.setup();
    renderHeaderSearch();

    await user.click(
      screen.getByRole("button", { name: /click to open search/i }),
    );

    const desktopPanel = screen.getByTestId("header-search-desktop-panel");
    const input = within(desktopPanel).getByRole("textbox", {
      name: /search site/i,
    });
    await user.type(input, "investor");

    await user.click(
      within(desktopPanel).getByRole("button", { name: /investor overview/i }),
    );

    expect(screen.getByTestId("location-echo")).toHaveTextContent("/investors");
  });

  it("uses valid overflow-y-auto and bounded min() width classes on the desktop panel", async () => {
    const user = userEvent.setup();
    renderHeaderSearch();

    await user.click(
      screen.getByRole("button", { name: /click to open search/i }),
    );

    const desktopPanel = screen.getByTestId("header-search-desktop-panel");
    expect(desktopPanel.className).toContain("w-[min(36rem,calc(100vw-2rem))]");
    expect(desktopPanel.className).not.toContain("max(");

    const list = within(desktopPanel).getByRole("list");
    expect(list.className).toContain("overflow-y-auto");
    expect(list.className).not.toContain("overflow-y:auto");
    expect(list.className).toContain("max-h-[min(48vh,28rem)]");
  });

  it("closes the search panel on Escape", async () => {
    const user = userEvent.setup();
    renderHeaderSearch();

    const toggle = screen.getByRole("button", {
      name: /click to open search/i,
    });
    await user.click(toggle);
    expect(
      screen.getByTestId("header-search-desktop-panel"),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByTestId("header-search-desktop-panel"),
    ).not.toBeInTheDocument();
  });
});
