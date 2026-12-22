import { ArrowDown, Download, Github, Linkedin, Mail, MapPin, Plus } from "lucide-react";
import DotField from "@/components/DotField";
import { profile } from "@/lib/portfolio";

function Portrait() {
  return (
    <figure className="portrait">
      <div className="portrait-dots" aria-hidden="true" />
      <div className="portrait-orbit" aria-hidden="true" />
      <Plus className="register top-left" aria-hidden="true" />
      <Plus className="register top-right" aria-hidden="true" />
      <Plus className="register bottom-left" aria-hidden="true" />
      <Plus className="register bottom-right" aria-hidden="true" />
      <div className="portrait-fade">
        <div className="portrait-disc" />
        {/* Use the original 1196 × 1096 photograph, with a responsive crop around Wayne. */}
        <svg className="portrait-photo" viewBox="190 40 740 740" role="img" aria-label="Wayne Popi in a suit and tie">
          <defs>
            <clipPath id="portrait-crop">
              <path d="M298 642 Q297 619 299 587 Q304 489 326 409
                C333 379 347 378 379 369 Q402 345 447 341 L488 323 L496 314
                L498 286 Q493 274 491 256 C480 245 478 214 484 201 Q487 197 493 200
                C496 182 497 153 516 132 Q521 121 538 114 Q545 104 561 101
                Q581 92 602 97 Q619 97 633 114 Q648 130 654 145
                Q666 164 659 187 Q654 202 651 228 Q663 224 660 237 Q656 255 646 260
                Q640 290 625 308 L627 324 L653 338 Q676 342 701 362
                Q731 368 771 393 Q784 400 788 420 Q807 527 815 579
                Q827 643 812 702 L774 781 L329 781 Q301 695 298 642 Z"/>
            </clipPath>
          </defs>
          <image href="/images/wayne-popi.jpg" width="1196" height="1096" clipPath="url(#portrait-crop)" />
        </svg>
      </div>
      <figcaption className="portrait-quote">
        <span>“</span>The future I want to build is a little easier to use.<span>”</span>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <DotField />
      <div className="shell hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">Wayne Popi<span>.</span></h1>
          <p className="role">Software Engineer</p>
          <p className="intro">
            I work across the full stack, designing interfaces, building APIs and modelling data.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View projects <ArrowDown size={18} /></a>
            <a className="button secondary" href={profile.cv} download="Wayne-Popi-CV.pdf">Download CV <Download size={17} /></a>
          </div>
          <div className="hero-meta">
            <a aria-label="GitHub" title="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github /></a>
            <a aria-label="LinkedIn" title="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /></a>
            <a aria-label="Email Wayne" title="Email Wayne" href={"mailto:" + profile.email}><Mail /></a>
            <span className="location"><MapPin size={16} aria-hidden="true" /> Zimbabwe</span>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
