import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Get in touch", href: "#contact", callToAction: true },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !navRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 621px)");
    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleViewportChange);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleViewportChange);
    };
  }, [menuOpen]);

  return (
    <header className="topbar">
      <nav ref={navRef} className="nav wrap" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          aria-label="Alendor, home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">A.</span>
          <span>Alendor</span>
        </a>
        <button
          ref={buttonRef}
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="navlinks"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>
        <div className={`navlinks${menuOpen ? " open" : ""}`} id="navlinks">
          {navigation.map(({ label, href, callToAction }) => (
            <a
              key={href}
              className={callToAction ? "nav-cta" : undefined}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
