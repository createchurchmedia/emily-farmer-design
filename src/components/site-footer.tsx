import { Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { EMAIL, PHONE } from "@/lib/contact";
import { siteNav } from "@/lib/site-nav";

const linkClass =
  "transition hover:text-neutral-950 hover:underline underline-offset-4 decoration-cta";

function phoneIsPlaceholder(phone: string) {
  return phone.trim().startsWith("[");
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const placeholder = phoneIsPlaceholder(PHONE);
  const digits = PHONE.replace(/\D/g, "");
  const tel = digits.length === 10 ? `+1${digits}` : PHONE.replace(/[^\d+]/g, "");

  return (
    <Container as="footer" className="mt-24 w-full pb-12 sm:mt-32 lg:mt-40">
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3">
        <div>
          <Logo className="block h-[50px] w-auto text-neutral-950" />
          <p className="mt-6 max-w-sm font-sans text-base font-normal leading-relaxed text-[#525252]">
            Experienced, professional graphic designer based in Indianapolis, Indiana.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-semibold tracking-wider text-neutral-950 uppercase">Site</h2>
          <ul className="mt-6 space-y-3 text-sm text-neutral-700">
            {siteNav.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  hash={"hash" in item ? item.hash : undefined}
                  activeOptions={"hash" in item ? { exact: true, includeHash: true } : { exact: true }}
                  className={linkClass}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wider text-neutral-950 uppercase">Contact</h2>
          <ul className="mt-6 space-y-3 text-sm text-neutral-700">
            <li>
              <a href={`mailto:${EMAIL}`} className={linkClass}>
                {EMAIL}
              </a>
            </li>
            <li>
              {placeholder ? (
                <span>{PHONE}</span>
              ) : (
                <a href={`tel:${tel}`} className={linkClass}>
                  {PHONE}
                </a>
              )}
            </li>
          </ul>
        </div>
      </div>
      <p className="mt-16 border-t border-neutral-200 pt-8 text-sm text-neutral-500">© {year} Emily Farmer</p>
    </Container>
  );
}
