import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { TestimonialCarousel } from "@/components/sections/testimonial-carousel";
import { ContactForm } from "@/components/forms/contact-form";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ClientShowcase } from "@/components/sections/client-showcase";

describe("Interactive UI components", () => {
  it("filters portfolio cards when selecting a category", async () => {
    const user = userEvent.setup();
    render(<PortfolioShowcase />);

    expect(screen.getByText("Bihari Thekua")).toBeInTheDocument();
    expect(screen.getByText("Capital Institute")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Education" }));
    expect(screen.getByText("Capital Institute")).toBeInTheDocument();
    expect(screen.queryByText("Suman Hospital")).not.toBeInTheDocument();
  });

  it("navigates testimonial carousel cleanly with Next and Previous buttons", async () => {
    const user = userEvent.setup();
    render(<TestimonialCarousel />);

    expect(screen.getByText("01 / 06")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(screen.getByText("02 / 06")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Previous testimonial" }));
    expect(screen.getByText("01 / 06")).toBeInTheDocument();
  });

  it("toggles dark/light theme and persists to localStorage", async () => {
    const user = userEvent.setup();
    window.localStorage.clear();
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const toggle = await screen.findByRole("button", { name: /switch to/i });
    await user.click(toggle);
    const stored = window.localStorage.getItem("vriddhi-media-theme");
    expect(["dark", "light"]).toContain(stored);
  });

  it("shows honest prototype validation feedback and stores no PII in localStorage", async () => {
    const user = userEvent.setup();
    window.localStorage.clear();
    render(<ContactForm />);

    await user.type(screen.getByLabelText(/Full Name/i), "Dr. Test User");
    await user.type(screen.getByLabelText(/Work Email/i), "doctor@example.com");
    await user.type(screen.getByLabelText(/Phone Number/i), "+91 98765 43210");
    await user.type(screen.getByLabelText(/Company \/ Institution Name/i), "Sunrise Clinic");
    await user.selectOptions(screen.getByLabelText(/Industry/i), "Healthcare");
    await user.type(screen.getByLabelText(/City/i), "Bengaluru");
    await user.selectOptions(
      screen.getByLabelText(/Service Required/i),
      "LVS90 Healthcare Growth System"
    );
    await user.type(
      screen.getByLabelText(/Current Business Challenge/i),
      "We want more consistent local patient enquiries."
    );
    await user.type(
      screen.getByLabelText(/Desired Growth Outcome/i),
      "Predictable consultation flow."
    );

    await user.click(screen.getByRole("button", { name: /Preview Enquiry Submission/i }));

    expect(await screen.findByText(/Demo Form Validation Complete/i)).toBeInTheDocument();
    expect(screen.getByText(/no message has been sent to a server/i)).toBeInTheDocument();
    expect(window.localStorage.length).toBe(0);
  });

  it("renders exact original We Love Our Clients showcase image with tap-to-expand trigger", async () => {
    const user = userEvent.setup();
    render(<ClientShowcase />);

    const img = screen.getByRole("img", { name: /We Love Our Clients/i });
    expect(img).toHaveAttribute("src", "/clients/we-love-our-clients.jpg");

    await user.click(screen.getByRole("button", { name: /Tap to View Full Size/i }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });
});
