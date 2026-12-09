import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { SocialIcon } from "./icons";
import { site } from "@/lib/site";

const left = [
  { href: "/music", label: "Music" },
  { href: "/videos", label: "Videos" },
  { href: "/about", label: "About" },
];
const right = [
  { href: "/signup", label: "Sign up" },
  { href: "/store", label: "Shop" },
];
const links = [...left, ...right];

/** Text logo. Swap Wordmark back to this if the script version returns. */
export function WordmarkText({ className = "wordmark" }: { className?: string }) {
  return (
    <span className={className}>
      <span className="wordmark-script">Emily Elyse</span>
      <span className="wordmark-family">Farmer</span>
    </span>
  );
}

export function Wordmark({ className = "logo-mark" }: { className?: string }) {
  return (
    <img
      className={className}
      src="/images/logo-silver-serif.png"
      alt="Emily Elyse Farmer"
    />
  );
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  const className = ["site-header", overlay ? "" : "solid"].filter(Boolean).join(" ");

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={className}>
        <div className="header-bar">
          <div className="nav-side left">
            <span className="social-balance" aria-hidden="true" />
            <nav className="nav-links">
              {left.map((link) => (
                <a
                  key={link.href}
                  className={path === link.href ? "nav-link active" : "nav-link"}
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <Link to="/" className="logo-link">
            <Wordmark />
          </Link>
          <div className="nav-side right">
            <nav className="nav-links">
              {right.map((link) => (
                <a
                  key={link.href}
                  className={path === link.href ? "nav-link active" : "nav-link"}
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="header-socials">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <SocialIcon name={social.label} />
                </a>
              ))}
            </div>
          </div>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? "burger open" : "burger"} />
          </button>
        </div>
      </header>
      {open ? (
        <div className="mobile-panel">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <div className="header-socials mobile-socials">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <SocialIcon name={social.label} />
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}

export function SocialRow() {
  return (
    <div className="socials page-socials">
      {site.socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
        >
          <SocialIcon name={social.label} />
        </a>
      ))}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link to="/" className="logo-link">
          <Wordmark />
        </Link>
        <div className="socials">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
            >
              <SocialIcon name={social.label} />
            </a>
          ))}
        </div>
        <p className="fine">
          © {new Date().getFullYear()} Emily Elyse Farmer. All rights reserved.
        </p>
        <p className="fine">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </footer>
  );
}
