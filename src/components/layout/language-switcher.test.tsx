import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageSwitcher } from "@/components/layout/language-switcher";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      language: "Language",
      selectLanguage: "Select language",
    };
    return messages[key] ?? key;
  },
}));

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/travel",
  Link: ({
    href,
    locale,
    children,
    prefetch: _prefetch,
    ...props
  }: {
    href: string;
    locale?: string;
    children: ReactNode;
    prefetch?: boolean;
  } & AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={`/${locale}${href === "/" ? "/" : href}/`} {...props}>
      {children}
    </a>
  ),
}));

describe("LanguageSwitcher", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("opens the disclosure menu and exposes real links for every locale", async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher />);

    const button = screen.getByRole("button", { name: /^Select language/ });
    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(button).toHaveAttribute("aria-controls");

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/en/travel/",
      "/ha/travel/",
      "/ar/travel/",
    ]);
    expect(links.map((link) => link.getAttribute("hreflang"))).toEqual(["en", "ha", "ar"]);
    expect(links[0]).toHaveAttribute("aria-current", "true");
    expect(links[1]).not.toHaveAttribute("aria-current");
  });

  it("closes on Escape and returns focus to the button", async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher />);

    const button = screen.getByRole("button", { name: /^Select language/ });
    await user.click(button);
    await user.tab();
    expect(screen.getByRole("link", { name: "English" })).toHaveFocus();

    await user.keyboard("{Escape}");

    expect(screen.queryAllByRole("link")).toHaveLength(0);
    expect(button).toHaveFocus();
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("opens from the keyboard and lets Tab move through the links", async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher />);

    await user.tab();
    const button = screen.getByRole("button", { name: /^Select language/ });
    expect(button).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(button).toHaveAttribute("aria-expanded", "true");

    await user.tab();
    expect(screen.getByRole("link", { name: "English" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("link", { name: "Hausa" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("link", { name: "العربية" })).toHaveFocus();
  });

  it("closes on an outside click and remembers the language choice", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <LanguageSwitcher />
        <button type="button">Outside</button>
      </div>,
    );

    await user.click(screen.getByRole("button", { name: /^Select language/ }));
    await user.click(screen.getByRole("button", { name: "Outside" }));
    expect(screen.queryAllByRole("link")).toHaveLength(0);

    await user.click(screen.getByRole("button", { name: /^Select language/ }));
    await user.click(screen.getByRole("link", { name: "Hausa" }));

    expect(window.localStorage.getItem("pryvo-locale")).toBe("ha");
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
