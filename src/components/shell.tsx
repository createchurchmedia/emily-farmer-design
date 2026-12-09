import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";

const EMAIL = "emilyfarmer808@gmail.com";

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <Link to="/" className="wordmark" onClick={close}>
          <span className="wordmark__name">Emily Farmer</span>
          <span className="wordmark__role">Graphic Designer</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <Link to="/" activeOptions={{ exact: true }} onClick={close}>
            Work
          </Link>
          <Link to="/information" onClick={close}>
            Information
          </Link>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="fullscreen-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={open ? "nav-icon is-open" : "nav-icon"} />
        </button>
      </header>
      <div id="fullscreen-menu" className={open ? "fullscreen-menu is-open" : "fullscreen-menu"} hidden={!open}>
        <nav aria-label="Mobile">
          <Link to="/" activeOptions={{ exact: true }} onClick={close}>
            Work
          </Link>
          <Link to="/information" onClick={close}>
            Information
          </Link>
        </nav>
      </div>
      <div className="site-frame">{children}</div>
      <footer className="site-footer">
        <p>Emily Farmer, Graphic Designer</p>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </footer>
    </>
  );
}
