import { useEffect, useRef, useState } from "react";
import { CV_FILENAME, CV_PATH, navItems } from "../data/portfolio";
import Icon from "./Icon";

export default function Header({ activeId }: { activeId: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="header" ref={headerRef}>
      <div className="header-inner">
        <a className="brand" href="#inicio" aria-label="Ir ao início">
          <span className="brand-mark">AF</span>
          <span>Andréa França</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              aria-current={activeId === id ? "true" : undefined}
              className={activeId === id ? "is-active" : undefined}
              href={`#${id}`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="cv-actions desktop-cv">
          <a
            aria-label="Visualizar currículo em nova aba"
            className="button cv-view-button"
            href={CV_PATH}
            rel="noreferrer"
            target="_blank"
            title="Abrir CV em nova aba"
          >
            <Icon name="eye" />
            Ver CV
          </a>
          <a
            aria-label="Baixar currículo em PDF"
            className="button cv-button"
            download={CV_FILENAME}
            href={CV_PATH}
          >
            <Icon name="download" />
            Baixar CV
          </a>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <Icon name={menuOpen ? "x" : "menu"} />
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Navegação móvel">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              aria-current={activeId === id ? "true" : undefined}
              className={activeId === id ? "is-active" : undefined}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <div className="mobile-cv-actions">
            <a
              className="button cv-view-button"
              href={CV_PATH}
              onClick={() => setMenuOpen(false)}
              rel="noreferrer"
              target="_blank"
            >
              <Icon name="eye" /> Ver CV
            </a>
            <a
              className="button cv-button"
              download={CV_FILENAME}
              href={CV_PATH}
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="download" /> Baixar CV
            </a>
          </div>
        </nav>
      )}

      <div aria-hidden="true" className="scroll-progress-track">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>
    </header>
  );
}
