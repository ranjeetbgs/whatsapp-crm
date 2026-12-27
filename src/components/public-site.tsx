import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";
import type { BrandingSettings } from "@/lib/settings";
import { PublicNavigation } from "@/components/public-navigation";
import type { CSSProperties } from "react";

function brandColors(color: string): CSSProperties {
  const primary = /^#[0-9a-f]{6}$/i.test(color) ? color : "#16a34a";
  const rgb = [1, 3, 5].map((i) => parseInt(primary.slice(i, i + 2), 16) / 255)
    .map((c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * rgb[0]! + 0.7152 * rgb[1]! + 0.0722 * rgb[2]!;
  return {
    "--pub-brand": primary,
    "--pub-brand-ink": luminance > 0.179 ? "#111111" : "#ffffff",
  } as CSSProperties;
}

export function PublicSite({ brand, children }: { brand: BrandingSettings; children: React.ReactNode }) {
  return (
    <div className="pub_site" style={brandColors(brand.primaryColor)}>
      <header className="pub_header">
        <div className="pub_headerInner">
          <Link href="/" className="pub_brandLink"><Brand appName={brand.appName} logoUrl={brand.logoUrl} /></Link>
          <PublicNavigation />
          <div className="pub_actions">
            <Link href="/login" className="pub_signIn">Sign in</Link>
            <Link href="/register" className="pub_headerCta">Get started <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </header>
      {children}
      <footer className="pub_footer">
        <div className="pub_footerInner">
          <div>
            <Link href="/" className="pub_brandLink"><Brand appName={brand.appName} logoUrl={brand.logoUrl} /></Link>
            <p>Customer conversations, together in one workspace.</p>
          </div>
          <nav aria-label="Footer navigation" className="pub_footerNav">
            <Link href="/contact">Contact us</Link>
            <Link href="/terms">Terms of service</Link>
            <Link href="/privacy">Privacy policy</Link>
          </nav>
        </div>
        <div className="pub_copyright">© {new Date().getFullYear()} {brand.appName}</div>
      </footer>
    </div>
  );
}
