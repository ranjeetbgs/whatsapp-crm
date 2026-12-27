import Link from "next/link";
import { ArrowRight, Check, CheckCheck, MessageCircle, Send, Users } from "lucide-react";
import { ExploreFeaturesButton } from "@/components/public-navigation";

const people = [
  { initials: "AM", name: "Alex Morgan", sub: "Just now" },
  { initials: "SK", name: "Sam Kim", sub: "2 min ago" },
  { initials: "JP", name: "Jordan Patel", sub: "12 min ago" },
  { initials: "RL", name: "Riley Lee", sub: "Yesterday" },
];

export function PublicHero() {
  return (
    <section className="pub_hero">
      <div className="pub_heroInner">
        <div>
          <div className="pub_eyebrow"><MessageCircle size={15} /> WhatsApp CRM</div>
          <h1 className="pub_heroTitle">Every conversation, <span>in one place.</span></h1>
          <p className="pub_heroText">Bring your team, contacts and campaigns together. Manage WhatsApp conversations from the first hello to the next sale.</p>
          <div className="pub_heroActions">
            <Link href="/register" className="pub_primaryCta">Get started <ArrowRight size={18} /></Link>
            <ExploreFeaturesButton />
          </div>
          <div className="pub_heroNote">
            <span><Check size={15} /> Shared team inbox</span>
            <span><Check size={15} /> CRM and automation</span>
          </div>
        </div>
        <div className="pub_preview" aria-hidden="true">
          <div className="pub_windowBar">
            <i className="pub_dot" /><i className="pub_dot" /><i className="pub_dot" />
            <span className="pub_windowLabel">Workspace preview</span>
          </div>
          <div className="pub_windowBody">
            <div className="pub_previewSide">
              <div className="pub_previewHeading">Inbox</div>
              {people.map((p, i) => (
                <div key={p.name} className={`pub_previewPerson ${i === 0 ? "pub_previewActive" : ""}`}>
                  <span className="pub_avatar">{p.initials}</span>
                  <div><div className="pub_personName">{p.name}</div><div className="pub_personSub">{p.sub}</div></div>
                </div>
              ))}
            </div>
            <div className="pub_previewChat">
              <div className="pub_chatHeader">
                <span className="pub_avatar">AM</span>
                <div><div className="pub_personName">Alex Morgan</div><div className="pub_personSub">WhatsApp conversation</div></div>
              </div>
              <div className="pub_chatBody">
                <div className="pub_bubble">Hi! Can you tell me more about your plans?<span className="pub_chatTime">10:24</span></div>
                <div className={`pub_bubble pub_outgoing`}>Of course! I can help you find the right fit.<span className="pub_chatTime">10:25 <CheckCheck size={12} style={{ display: "inline" }} /></span></div>
                <div className="pub_bubble">That sounds great, thank you!<span className="pub_chatTime">10:26</span></div>
              </div>
              <div className="pub_composer">Type a reply… <Send size={14} /></div>
            </div>
          </div>
          <div className="pub_previewBadge"><span className="pub_badgeIcon"><Users size={17} /></span> Team inbox</div>
        </div>
      </div>
    </section>
  );
}
