import { render, screen } from "@repo/testing/test-utils";

import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { useActiveSection } from "@/lib/hooks/ui/use-active-section";

import { Navbar } from "./navbar";
vi.mock(import("@/lib/hooks/ui/use-active-section"));
vi.mock(import("@/lib/hooks/performance/use-should-reduce-motion"));

vi.mock(
  import("@/components/shared/theme-toggle") as unknown as string,
  () => ({
    ThemeToggle: () => <button type="button">Toggle Theme</button>,
  })
);

vi.mock(
  import("@/components/shared/effects/magnetic") as unknown as string,
  () => ({
    Magnetic: ({ children }: { children: React.ReactNode }) => children,
  })
);

describe(Navbar, () => {
  beforeEach(() => {
    vi.mocked(useActiveSection).mockReturnValue("hero");
    vi.mocked(useShouldReduceMotion).mockReturnValue(false);
  });

  it("removes backdrop blur when motion is reduced", () => {
    vi.mocked(useShouldReduceMotion).mockReturnValue(true);

    render(<Navbar />);

    expect(screen.getByRole("navigation")).toHaveClass("bg-secondary");
    expect(screen.getByRole("navigation")).not.toHaveClass("backdrop-blur-lg");
  });

  it("renders the navigation links and theme toggle", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/#projects"
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/#contact"
    );
    expect(
      screen.getByRole("button", { name: "Toggle Theme" })
    ).toBeInTheDocument();
  });

  it("highlights the active section returned by the section-tracking hook", () => {
    vi.mocked(useActiveSection).mockReturnValue("projects");

    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Projects" })).toHaveClass(
      "bg-primary/15"
    );
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveClass(
      "bg-primary/15"
    );
  });
});
