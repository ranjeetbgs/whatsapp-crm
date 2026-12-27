"use client";

import { useState } from "react";

export function ContactEmailForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);
  return <form className="mt-6" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `CRM enquiry from ${String(data.get("name")).trim()}`;
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }}>
    <label className="pub_formField">Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
    <label className="pub_formField">Your email<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
    <label className="pub_formField">Message<textarea name="message" required maxLength={3000} /></label>
    <button type="submit" className="pub_headerCta">Open email app</button>
    <p className="mt-3 text-sm text-[#536d60]" aria-live="polite">{opened ? "Your email app should open with the message ready to send." : "This opens your email app with your message filled in."}</p>
  </form>;
}
