import { PublicSite } from "@/components/public-site";
import { DEFAULT_BRANDING, getBranding } from "@/lib/settings";

export default async function PublicInfoLayout({ children }: { children: React.ReactNode }) {
  const brand = await getBranding().catch(() => DEFAULT_BRANDING);
  return <PublicSite brand={brand}><div className="pub_pageEnter">{children}</div></PublicSite>;
}
