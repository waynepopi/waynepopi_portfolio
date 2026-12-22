import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "@/lib/portfolio";
import { WhatsAppIcon } from "../Brand";

export default function Contact() {
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNotice("Email copied");
    } catch {
      setNotice("Select the email address to copy it.");
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell">
        <h2 id="contact-title">Let’s talk<span>.</span></h2>
        <p>I’m open to full-time roles and freelance projects.</p>
        <div className="contact-email">
          <a href={"mailto:" + profile.email}>{profile.email} <ArrowUpRight /></a>
          <button className="icon-button" onClick={copyEmail} title="Copy email address" aria-label="Copy email address">
            {notice === "Email copied" ? <Check /> : <Copy />}
          </button>
          <span className="copy-notice" role="status">{notice}</span>
        </div>
        <div className="contact-links">
          <a href={"tel:" + profile.phone.replace(/\s/g, "")}>{profile.phone}</a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
        </div>
        <footer>
          <span>© {new Date().getFullYear()} Wayne Popi</span>
          <a href="#home">Back to top <ArrowUp size={16} /></a>
        </footer>
      </div>
    </section>
  );
}
