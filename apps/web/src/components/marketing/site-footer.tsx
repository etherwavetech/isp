import Link from "next/link";
import { LogoMark, SUPPORT_PHONE_DISPLAY, whatsappLink } from "./brand";

const DEFAULT_DESCRIPTION =
  "ISP management and billing software for internet providers and hotspot operators in Kenya — subscribers, M-Pesa collections, MikroTik and RADIUS in one platform.";

type FooterLink = { label: string; href: string; external?: boolean };

/** Every entry points at a page or section that exists. There is deliberately no "Privacy Policy"
 *  or social-media column: neither exists yet, and a footer link to nothing reads as abandoned. */
function columns(supportEmail?: string): { title: string; links: FooterLink[] }[] {
  return [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/#pricing" },
        { label: "Integrations", href: "/#integrations" },
        { label: "Dashboard", href: "/dashboard" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/#about" },
        supportEmail
          ? { label: "Contact", href: `mailto:${supportEmail}`, external: true }
          : { label: "Contact", href: whatsappLink("Hello Etherwave, I'd like to talk to your team."), external: true },
        { label: "Support", href: whatsappLink("Hello Etherwave Billing System Support"), external: true },
      ],
    },
    {
      title: "More",
      links: [
        { label: "Customer portal", href: "/app" },
        { label: "Hardware store", href: "/shop" },
        { label: "Track an order", href: "/track" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms of Service", href: "/terms" },
        { label: "Refund Policy", href: "/refund-policy" },
        { label: "Age Policy", href: "/age-policy" },
      ],
    },
  ];
}

export function SiteFooter({
  description = DEFAULT_DESCRIPTION,
  supportEmail,
  copyrightYear,
}: {
  description?: string;
  supportEmail?: string;
  copyrightYear?: string;
}) {
  const year = copyrightYear || String(new Date().getFullYear());

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-slate-950 text-slate-300">
      {/* Deep-orange glow bleeding up from the top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 -z-10 h-64 bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.18),transparent_60%)]"
      />
      {/* Hairline grid, same language as the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="Etherwave Billing System home" className="inline-block">
              {/* Logo is authored for light backgrounds; invert it on dark. Remove `invert`
                  if you ship a dark variant of the mark instead. */}
              <span className="inline-block [filter:invert(1)_brightness(1.6)_contrast(0.9)]">
                <LogoMark />
              </span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-slate-400">{description}</p>
            <a
              href={whatsappLink("Hello Etherwave Billing Support Support")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-600/40 bg-orange-500/10 px-3.5 py-1.5 text-sm font-medium text-orange-200 transition-colors hover:border-orange-500/60 hover:bg-orange-500/20 hover:text-orange-100"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              {SUPPORT_PHONE_DISPLAY}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns(supportEmail).map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {col.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => {
                    const cls =
                      "group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded";
                    const arrow = (
                      <span
                        aria-hidden="true"
                        className="translate-x-0 text-orange-400 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                      >
                        →
                      </span>
                    );
                    return (
                      <li key={link.label}>
                        {link.external ? (
                          <a
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className={cls}
                          >
                            {link.label}
                            {arrow}
                          </a>
                        ) : (
                          <Link href={link.href} className={cls}>
                            {link.label}
                            {arrow}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Etherwave. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="text-base leading-none">🇰🇪</span>
            Made in Nakuru, Kenya
          </p>
        </div>
      </div>
    </footer>
  );
}