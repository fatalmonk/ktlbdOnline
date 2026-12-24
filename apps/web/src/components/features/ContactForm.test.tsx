import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactForm from "./ContactForm";

describe("ContactForm", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders all fields with accessible labels and required indicators", () => {
    render(<ContactForm />);

    expect(screen.getByLabelText(/name/i)).toHaveAttribute(
      "aria-required",
      "true",
    );
    expect(screen.getByLabelText(/email/i)).toHaveAttribute(
      "aria-required",
      "true",
    );
    expect(screen.getByLabelText(/company/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/subject/i)).toHaveAttribute(
      "aria-required",
      "true",
    );
    expect(screen.getByLabelText(/message/i)).toHaveAttribute(
      "aria-required",
      "true",
    );
  });

  it("shows accessible client-side validation errors when submitting empty form", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(
      screen.getByRole("button", { name: /prepare email draft|send message/i }),
    );

    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Subject is required")).toBeInTheDocument();
    expect(screen.getByText("Message is required")).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/name/i);
    expect(nameInput).toHaveAttribute("aria-invalid", "true");
    expect(nameInput).toHaveAttribute("aria-describedby", "name-error");
  });

  it("validates email format, phone format, and minimum message length", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText(/name/i), "A");
    await user.type(screen.getByLabelText(/email/i), "invalid-email");
    await user.type(screen.getByLabelText(/phone/i), "abc!!!");
    await user.selectOptions(screen.getByLabelText(/subject/i), "sales");
    await user.type(screen.getByLabelText(/message/i), "Too short");

    await user.click(
      screen.getByRole("button", { name: /prepare email draft|send message/i }),
    );

    expect(
      screen.getByText("Name must be at least 2 characters"),
    ).toBeInTheDocument();
    expect(screen.getByText("Please enter a valid email")).toBeInTheDocument();
    expect(
      screen.getByText("Please enter a valid phone number"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Message must be at least 10 characters"),
    ).toBeInTheDocument();

    // Typing clears the field error
    await user.type(screen.getByLabelText(/name/i), "lvi");
    expect(
      screen.queryByText("Name must be at least 2 characters"),
    ).not.toBeInTheDocument();
  });

  it("prepares a manual email draft without claiming delivery or resetting inputs", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "Test Buyer" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "buyer@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/company/i), {
      target: { value: "Example Apparel" },
    });
    fireEvent.change(screen.getByLabelText(/phone/i), {
      target: { value: "+880 1700 000000" },
    });
    fireEvent.change(screen.getByLabelText(/subject/i), {
      target: { value: "sales" },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Requesting denim manufacturing capacity details." },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /prepare email draft|send message/i }),
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      /nothing has been sent/i,
    );
    const link = screen.getByRole("link", { name: /open email draft/i });
    expect(link).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:sales@ktlbd.com"),
    );
    expect(decodeURIComponent(link.getAttribute("href")!)).toContain(
      "Requesting denim manufacturing capacity details.",
    );
    expect(screen.getByLabelText(/name/i)).toHaveValue("Test Buyer");
  });
});
