import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { DEFAULT_BRANDING, getBranding } from "@/lib/settings";
import { ContactEmailForm } from "./contact-email-form";

export const metadata: Metadata = { title: "Contact us" };

export default async function ContactPage() {
  const brand = await getBranding().catch(() => DEFAULT_BRANDING);
  return <main className="pub_legal">
    <div className="pub_sectionKicker">Get in touch</div>
    <h1 className="pub_sectionTitle">Contact us</h1>
    <p className="pub_sectionIntro">Have a question about the CRM, your workspace or getting started? We’re here to help.</p>
    <div className="pub_contactCard">
      <h2 style={{ marginTop: 0 }}>Email our team</h2>
      {brand.supportEmail ? <>
        <p className="flex items-center gap-2"><Mail size={18} /> <a className="underline" href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a></p>
        <ContactEmailForm email={brand.supportEmail} />
      </> : <p>Contact details have not been published yet. The site administrator can add a support email in Admin settings.</p>}
    </div>
  </main>;
}
