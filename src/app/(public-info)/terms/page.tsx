import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  return <main className="pub_legal">
    <div className="pub_sectionKicker">Legal</div>
    <h1 className="pub_sectionTitle">Terms of service</h1>
    <p className="pub_sectionIntro">These terms describe use of this CRM workspace and its associated services.</p>
    <h2>Using the service</h2>
    <p>Use the service for lawful business purposes. You are responsible for the information you enter, the messages you send and the activity of people you invite to your workspace.</p>
    <h2>Accounts and workspaces</h2>
    <p>Provide accurate account information and keep your sign-in details confidential. Workspace owners manage team access and should remove access when it is no longer needed.</p>
    <h2>Messaging and third-party services</h2>
    <p>Only contact people where you have an appropriate basis and any required consent. Follow applicable messaging rules and the terms of connected providers, including WhatsApp. Availability may depend on those providers.</p>
    <h2>Plans and availability</h2>
    <p>Where paid plans are offered, the applicable pricing, limits and billing period are shown during checkout. Features and availability may change as the service develops.</p>
    <h2>Questions</h2>
    <p>For questions about these terms, <Link className="underline" href="/contact">contact the service operator</Link>.</p>
  </main>;
}
