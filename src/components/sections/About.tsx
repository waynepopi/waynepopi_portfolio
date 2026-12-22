import { ArrowUpRight, Trophy } from "lucide-react";
import { profile } from "@/lib/portfolio";

export default function About() {
  return (
    <section id="about" className="shell section split" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">About me<span>.</span></h2>
        <p className="about-text">
          I’m Wayne, a software engineer based in Zimbabwe. I like getting involved early, when a problem is still taking shape and a good question can change what we build.
        </p>
        <p className="about-text">
          I turn complex requirements into clear technical decisions. I design how systems fit together, write and test the code, and trace problems across the stack.
        </p>
        <p className="about-text">
          I care about the details people notice when they use my software and the ones a teammate notices when they read my code.
        </p>
        <div className="award">
          <Trophy size={21} aria-hidden="true" />
          <p><strong>Third place</strong> · BancABC University Hackathon, 2026</p>
        </div>
        <a className="inline-link" href={profile.cv} target="_blank" rel="noreferrer">
          Read my CV <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="journey">
        <h3 className="eyebrow">Experience &amp; education</h3>
        <div>
          <h4>Civil Legacy</h4>
          <p>Software Engineer · Present</p>
          <p>I develop web software and maintain the engineering tools and internal systems our teams rely on.</p>
        </div>
        <div>
          <h4>GreyBox Gaming</h4>
          <p>Software Systems Assistant · 2024</p>
          <p>I worked with the development team on tournament scheduling and the interfaces players use to view fixtures.</p>
        </div>
        <div>
          <h4>Bindura University of Science Education</h4>
          <p>Software Engineering · Expected graduation in 2027</p>
        </div>
      </div>
    </section>
  );
}
