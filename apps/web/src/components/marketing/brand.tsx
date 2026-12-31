/**
 * Brand primitives for the public site (homepage, legal pages, auth screens).
 *
 * The contact details live here once so the header, footer, CTAs and floating support links can
 * never disagree about how to reach the business. The WhatsApp line is the one contact route the
 * business actually operates today; the support email is editable per deployment through the
 * landing CMS and is passed in where it is shown.
 */

export const SUPPORT_PHONE_DISPLAY = "+254 7123 811 97";
export const SUPPORT_WHATSAPP_NUMBER = "254712381197";

export function whatsappLink(message: string): string {
  return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** The Etherwave square "E" mark. */

import Image from "next/image";

/**
 * Brand mark. Renders the PNG logo from `/public/logo.png`.
 * Keep `size` square — the mark is designed on a 1:1 canvas.
 */
export function LogoMark({
  size = 32,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/logo.png"
      alt=""
      width={size}
      height={size}
      priority
      className={`shrink-0 select-none ${className}`}
    />
  );
}


export function Logo({ inverted = false, className = "" }: { inverted?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span
        className={`text-[1.2rem] font-semibold tracking-[-0.02em] ${inverted ? "text-white" : "text-slate-950"}`}
      >
        Etherwave<span className={inverted ? "text-blue-400" : "text-blue-700"}> Billing System</span>
      </span>
    </span>
  );
}
