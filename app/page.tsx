import Image from "next/image";
import Link from "next/link";
import { HeroScrollDemo } from "@/components/ui/demo";
import HomeGallery from "@/components/HomeGallery";
import MediaTicker from "@/components/MediaTicker";

const proofLines = [
  ["Assumption", "Assume n is even."],
  ["Definition", "Then n = 2k for some integer k."],
  ["Algebra", "Squaring gives n² = 4k²."],
  ["Rewrite", "So n² = 2(2k²), which is even."],
  ["Conclusion", "Therefore n² is even."],
];

const learningCards = [
  { number: "01", symbol: "◇", title: "Learn proofs", body: "Start with the structure of a proof, then build toward logic, direct proofs, and deeper topics.", href: "/learn", meta: "Structured curriculum" },
  { number: "02", symbol: "✎", title: "Practice problems", body: "Work through problems that reward clean reasoning instead of memorized tricks.", href: "/practice", meta: "Proof feedback" },
  { number: "03", symbol: "♜", title: "Compete", body: "Join MathBase contests and apply for the travel competition team.", href: "/competition", meta: "Original problems" },
];

const branches = ["Number theory", "Combinatorics", "Graph theory", "Logic", "Algebra", "Geometry"];

export default function Home() {
  return <main className="mb-home">
    <MediaTicker />

    <a className="mb-maa-feature" href="https://maa.org/math-values/mathbase-making-advanced-mathematics-accessible-to-high-schoolers/" target="_blank" rel="noreferrer">
      <span className="mb-maa-logo"><Image src="/media/maa-logo.png" alt="Mathematical Association of America" width={600} height={600}/></span>
      <span className="mb-maa-copy"><small>FEATURED BY MAA</small><strong>Math Base featured by MAA</strong><span>Read the Math Values story about making advanced mathematics accessible to high schoolers.</span></span>
      <b>Read the feature ↗</b>
    </a>

    <section className="mb-home-hero">
      <div className="mb-home-intro">
        <div className="mb-kicker"><span/> Proof-based math learning</div>
        <h1>Learn to think in <em>proofs.</em></h1>
        <p>Move from mathematical intuition to rigorous reasoning through focused lessons, thoughtful practice, and competition opportunities.</p>
        <div className="mb-home-actions"><Link className="mb-button-primary" href="/learn">Start learning <span>→</span></Link><Link className="mb-button-secondary" href="/competition">View competitions <span>↗</span></Link></div>
        <div className="mb-principles"><div><strong>Proof-first</strong><small>curriculum</small></div><div><strong>Free</strong><small>resources</small></div><div><strong>Student-led</strong><small>team</small></div></div>
      </div>

      <div className="mb-proof-stage">
        <div className="mb-stage-grid"/>
        <article className="mb-proof-card">
          <header><div><span>PROOF PREVIEW</span><h2>A clean argument, line by line</h2></div><b>Direct proof</b></header>
          <div className="mb-proof-claim"><span>CLAIM</span><p>If <i>n</i> is even, then <i>n²</i> is even.</p></div>
          <ol>{proofLines.map(([label,line],index)=><li key={label}><span>{String(index+1).padStart(2,"0")}</span><p>{line}</p><small>{label}</small></li>)}</ol>
        </article>
        <div className="mb-proof-float"><span>✓</span><p><strong>Every step justified</strong><small>Complete argument</small></p></div>
      </div>
    </section>

    <HeroScrollDemo />

    <HomeGallery />

    <section className="mb-home-section">
      <header className="mb-section-head"><div><span>BUILD YOUR FOUNDATION</span><h2>Three ways to grow.</h2></div><p>Learn the language of proof, apply it deliberately, then test your ideas in competition.</p></header>
      <div className="mb-path-grid">{learningCards.map(card=><Link key={card.title} href={card.href} className="mb-path-card"><div className="mb-card-top"><span>{card.number}</span><i>{card.symbol}</i></div><h3>{card.title}</h3><p>{card.body}</p><div><small>{card.meta}</small><b>→</b></div></Link>)}</div>
    </section>

    <section className="mb-team-feature">
      <div className="mb-team-photo"><Image src="/img-4155.jpeg" alt="MathBase students outside a collaboration space" width={1820} height={1180}/><span>STUDENT-LED · PROOF-DRIVEN</span></div>
      <div className="mb-team-copy"><span>COMPETITION TEAM</span><h2>Train seriously.<br/><em>Compete together.</em></h2><p>MathBase is building a team for students who want to practice advanced problem solving and travel to college competitions.</p><Link className="mb-button-light" href="/competition-team">Apply to join <span>→</span></Link></div>
    </section>

    <section className="mb-home-section mb-subjects">
      <header className="mb-section-head"><div><span>EXPLORE THE CURRICULUM</span><h2>A foundation that branches into real problem solving.</h2></div><Link href="/learn">Browse all lessons →</Link></header>
      <div className="mb-branch-grid">{branches.map((branch,index)=><Link href="/learn" key={branch}><span>{["ℤ","◫","⌘","∀","∑","△"][index]}</span><strong>{branch}</strong><i>↗</i></Link>)}</div>
    </section>

    <section className="mb-recent-press">
      <a className="mb-recent-cover" href="/media/math-base-south-asian-times.pdf" target="_blank" rel="noreferrer"><Image src="/media/math-base-south-asian-times.png" alt="South Asian Times feature about Math Base" width={792} height={1080}/><span>View clipping ↗</span></a>
      <div><span>RECENTLY AT MATH BASE</span><small>NOVEMBER 21–27, 2026 · THE SOUTH ASIAN TIMES</small><h2>Making advanced mathematics accessible to high schoolers.</h2><p>The South Asian Times profiles Math Base’s student-led work, free learning resources, competitions, and community of more than 5,000 students across the United States.</p><nav><a className="mb-button-primary" href="https://thesouthasiantimes.info/New-Jersey/news/making-advanced-mathematics-accessible-to-high-schoolers/10637" target="_blank" rel="noreferrer">Read the feature</a><a href="https://thesouthasiantimes.info/e-paper/news/november--vol-issue-/10693" target="_blank" rel="noreferrer">Browse the full issue</a><a href="/media/math-base-south-asian-times.pdf" download>Download PDF</a></nav></div>
    </section>

    <section className="mb-yale-feature">
      <Image src="/media/yale-mmaths-landscape.jpeg" alt="Math Base team members at Yale MMATHS 2026 holding event shirts" width={1560} height={1170}/>
      <div><span>OUT IN THE MATH WORLD</span><h2>Math Base goes to Yale MMATHS.</h2><p>Taking the same curiosity we build online into a day of collaborative problem solving, competition, and mathematical community at Yale.</p><div><Link className="mb-button-primary" href="/collaborations-sponsors">See collaborations <span>→</span></Link><a className="mb-instagram-inline" href="https://www.instagram.com/math.base24/" target="_blank" rel="noreferrer"><Image src="/media/instagram.png" alt="" width={22} height={22}/> Follow @math.base24</a></div></div>
    </section>

    <section className="mb-media-ribbon"><div><span>MATH BASE IN THE MEDIA</span><h2>A student-built idea reaching thousands.</h2><p>Read the story behind Math Base and follow its progress through community coverage and social updates.</p></div><div><a href="https://youthtoday.org/2026/11/mathbase-grew-out-math-opportunities-wanted-school/" target="_blank" rel="noreferrer">Read the Youth Today feature ↗</a><a href="https://www.tapinto.net/towns/hamilton-and-robbinsville/sections/education/articles/why-robbinsville-high-school-students-created-app-that-now-reaches-thousands" target="_blank" rel="noreferrer">Read the TAPinto feature ↗</a><a href="https://www.instagram.com/p/De0HmgGAZ4p/" target="_blank" rel="noreferrer">View the featured post ↗</a></div></section>
  </main>;
}
