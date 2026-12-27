import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return <main className="pub_legal">
    <div className="pub_sectionKicker">Legal</div>
    <h1 className="pub_sectionTitle">Privacy policy</h1>
    <p className="pub_sectionIntro">This page explains the information used to operate this CRM. The service operator manages the deployment and its data practices.</p>
    <h2>Information used</h2>
    <p>The CRM processes account details, workspace membership, contact information, conversations and activity entered or received through connected services. If billing is enabled, it also processes billing details and payment references.</p>
    <h2>How information is used</h2>
    <p>Information is used to provide the inbox, manage contacts and campaigns, run configured automations, support users and administer workspaces. Connected AI features may send relevant content to the provider configured by the workspace.</p>
    <h2>Connected services</h2>
    <p>When enabled, WhatsApp, email, payment and AI providers receive information needed for the features you use. Their own policies govern their handling of that information.</p>
    <h2>Retention and choices</h2>
    <p>Retention depends on the operator’s configuration, business needs and applicable obligations. Workspace members can manage CRM records according to their permissions. Contact the operator for requests concerning access, correction or deletion of personal information.</p>
    <h2>Cookies</h2>
    <p>The application uses cookies for sign-in and preferences such as language. Browser settings can be used to manage cookies, though disabling sign-in cookies can prevent access to the workspace.</p>
    <h2>Contact</h2>
    <p>For privacy questions or requests, <Link className="underline" href="/contact">contact the service operator</Link>.</p>
  </main>;
}
