import { describe, it, expect } from "vitest";
import { render, screen } from "../test/test-utils";
import Home from "./Home";
describe("Home Page", () => {
  it("renders hero heading, verified location, and primary/secondary CTAs", () => {
    render(<Home />);

    expect(
      screen.getAllByRole("heading", {
        name: /Power your apparel production/i,
      })[0],
    ).toBeInTheDocument();

    expect(
      screen.getAllByText(/Woven garment manufacturing · Chattogram/i)[0],
    ).toBeInTheDocument();

    const primaryCta = screen.getAllByRole("link", { name: /Get a Quote/i })[0];
    expect(primaryCta).toBeInTheDocument();
    expect(primaryCta).toHaveAttribute("href", "/rfq");

    const secondaryCta = screen.getAllByRole("link", {
      name: /View Catalogue/i,
    })[0];
    expect(secondaryCta).toBeInTheDocument();
    expect(secondaryCta).toHaveAttribute("href", "/products");

    const pauseToggle = screen.getByRole("button", {
      name: /Pause slideshow/i,
    });
    expect(pauseToggle).toBeInTheDocument();
    expect(pauseToggle).toHaveAttribute("aria-pressed", "false");
  });

  it("renders primary hero image with alt text", () => {
    render(<Home />);

    expect(
      screen.getAllByAltText(
        /Illustrative global logistics and garment supply chain/i,
      )[0],
    ).toBeInTheDocument();
  });

  it("eventually loads below-the-fold sections", async () => {
    render(<Home />);

    const timeout = 15000;
    expect(
      await screen.findByRole("heading", { name: /Our Works/i }, { timeout }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: /In The News/i }, { timeout }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole(
        "region",
        { name: /Investor snapshot/i },
        { timeout },
      ),
    ).toBeInTheDocument();
  });
});
