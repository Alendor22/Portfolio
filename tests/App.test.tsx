// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../src/App";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<App />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

function getMenuButton() {
  const button = container.querySelector<HTMLButtonElement>(".menu-button");
  if (!button) throw new Error("Menu button is missing");
  return button;
}

describe("portfolio", () => {
  it("renders sections and project links", () => {
    for (const id of ["home", "projects", "skills", "experience", "contact"]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    expect(container.querySelectorAll(".project-card")).toHaveLength(3);
    expect(
      container.querySelector('a[href="https://levels-three.vercel.app/"]'),
    ).not.toBeNull();
    expect(container.querySelectorAll(".timeline-item")).toHaveLength(7);
  });

  it("toggles the mobile menu and closes it after navigation", () => {
    const button = getMenuButton();
    act(() => button.click());
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(
      container.querySelector("#navlinks")?.classList.contains("open"),
    ).toBe(true);
    const link = container.querySelector<HTMLAnchorElement>(
      '#navlinks a[href="#skills"]',
    );
    act(() => link?.click());
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("closes on Escape and returns focus to the menu button", () => {
    const button = getMenuButton();
    act(() => button.click());
    act(() =>
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })),
    );
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  it("closes when clicking outside the navigation", () => {
    const button = getMenuButton();
    act(() => button.click());
    act(() =>
      document.body.dispatchEvent(
        new MouseEvent("pointerdown", { bubbles: true }),
      ),
    );
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });
});
