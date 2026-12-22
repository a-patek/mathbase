import type { Metadata } from "next";
import Image from "next/image";
import MediaTicker from "@/components/MediaTicker";

export const metadata: Metadata = {
  title: "Collaborations & Media | MathBase",
  description: "MathBase collaborations, events, sponsors, and media coverage.",
};

export default function CollaborationsSponsorsPage() {
  return <main className="mb-collab-page">
    <header className="mb-collab-intro"><div><span>COLLABORATIONS & MEDIA</span><h1>Math grows through <em>community.</em></h1><p>Events, creative partnerships, sponsors, and stories that carry Math Base beyond the screen.</p></div><a className="mb-button-primary" href="https://www.instagram.com/math.base24/" target="_blank" rel="noreferrer">Follow on Instagram <span>↗</span></a></header>

    <a className="mb-maa-feature mb-maa-feature-collabs" href="https://maa.org/math-values/mathbase-making-advanced-mathematics-accessible-to-high-schoolers/" target="_blank" rel="noreferrer">
      <span className="mb-maa-logo"><Image src="/media/maa-logo.png" alt="Mathematical Association of America" width={600} height={600}/></span>
      <span className="mb-maa-copy"><small>FEATURED BY MAA</small><strong>Math Base featured by MAA</strong><span>Math Values highlights Math Base’s work making advanced mathematics accessible to high schoolers.</span></span>
      <b>Read the feature ↗</b>
    </a>

    <MediaTicker />

    <section className="mb-collab-hero">
      <div><span>YALE MMATHS 2026</span><h2>Showing up for the mathematics—and the people around it.</h2><p>Math Base traveled to Yale MMATHS for a day centered on creative problem solving and mathematical community. The experience reflects what the project is built for: making serious mathematics feel social, welcoming, and worth sharing.</p><dl><div><dt>Yale</dt><dd>New Haven, CT</dd></div><div><dt>MMATHS</dt><dd>2026 competition</dd></div><div><dt>Math Base</dt><dd>In the community</dd></div></dl></div>
      <figure><Image src="/media/yale-mmaths-portrait.jpeg" alt="Two Math Base team members holding Yale MMATHS 2026 shirts" width={1170} height={1560} priority/><figcaption>Math Base at Yale MMATHS 2026</figcaption></figure>
    </section>

    <section className="mb-collab-section"><header><span>CREATIVE COLLABORATORS</span><h2>Tools that make mathematics visible.</h2></header><article className="mb-desmos-card"><div><Image src="/media/desmos.png" alt="Desmos" width={779} height={202}/></div><section><span>COLLABORATION</span><h3>Exploring mathematics with Desmos.</h3><p>Desmos brings mathematical ideas to life through dynamic graphs and interactive visual thinking—a natural fit for Math Base’s learning-first approach.</p></section><a href="https://www.desmos.com/" target="_blank" rel="noreferrer">Visit Desmos ↗</a></article></section>

    <section className="mb-community-collab"><figure><Image src="/img-4155.jpeg" alt="Math Base students outside Code Ninjas" width={1820} height={1180}/><figcaption>Math Base students outside Code Ninjas</figcaption></figure><div><span>COMMUNITY COLLABORATION</span><h2>Code Ninjas</h2><p>Code Ninjas has been one of the community spaces connected to Math Base’s student-led work—bringing together coding, mathematics, mentoring, and competition-focused collaboration.</p><small>LOCAL PARTNERSHIP · STUDENT COMMUNITY</small></div></section>

    <section className="mb-community-photo-grid">
      <figure className="is-wide"><Image src="/media/mathbase-bench.jpg" alt="Math Base students sharing a Math Base shirt" fill sizes="(max-width: 760px) 100vw, 60vw"/><figcaption>Growing the Math Base community</figcaption></figure>
      <figure><Image src="/media/mathbase-wall.jpg" alt="Two students wearing Math Base shirts" fill sizes="(max-width: 760px) 100vw, 30vw"/><figcaption>Student-built and student-led</figcaption></figure>
      <figure><Image src="/media/study-session.jpg" alt="Math Base students working together" fill sizes="(max-width: 760px) 100vw, 30vw"/><figcaption>Ideas taking shape together</figcaption></figure>
    </section>

    <section className="mb-collab-section"><header><span>PRESS & STORIES</span><h2>Math Base in the media.</h2></header><div className="mb-media-grid">
      <a href="https://thesouthasiantimes.info/New-Jersey/news/making-advanced-mathematics-accessible-to-high-schoolers/10637" target="_blank" rel="noreferrer" className="mb-media-card mb-sat-card"><b>The South Asian Times</b><div><span>RECENT PRESS · NOVEMBER 2026</span><h3>Making advanced mathematics accessible to high schoolers</h3><p>A feature on Math Base’s student-led mission, educational resources, competitions, and growing national reach.</p><strong>Read the article ↗</strong></div></a>
      <a href="/media/math-base-south-asian-times.pdf" target="_blank" rel="noreferrer" className="mb-media-card mb-clipping-card"><Image src="/media/math-base-south-asian-times.png" alt="South Asian Times feature page about Math Base" width={792} height={1080}/><div><span>PRESS CLIPPING</span><h3>Read the feature as it appeared in print.</h3><p>Open the full-page newspaper clipping.</p><strong>Open the PDF ↗</strong></div></a>
      <a href="https://youthtoday.org/2026/11/mathbase-grew-out-math-opportunities-wanted-school/" target="_blank" rel="noreferrer" className="mb-media-card mb-youth-today-card"><b>Youth Today</b><div><span>YOUTH PERSPECTIVES · NOVEMBER 25, 2026</span><h3>MathBase grew out of the math opportunities we wanted in school</h3><p>Ahaan Pathak and Ayaan Saini share why they founded MathBase, how student leadership shaped it, and why accessible enrichment matters.</p><strong>Read the article ↗</strong></div></a>
      <a href="https://www.tapinto.net/towns/hamilton-and-robbinsville/sections/education/articles/why-robbinsville-high-school-students-created-app-that-now-reaches-thousands" target="_blank" rel="noreferrer" className="mb-media-card mb-tapinto-card"><b>TAP<span>into</span></b><div><span>EDUCATION FEATURE</span><h3>Why Robbinsville High School students created an app that now reaches thousands</h3><p>Read the local story behind Math Base, its student founders, and the need that inspired the platform.</p><strong>Read the article ↗</strong></div></a>
    </div></section>

    <section className="mb-collab-gallery"><figure><Image src="/media/yale-mmaths-landscape.jpeg" alt="Math Base team at Yale MMATHS 2026" width={1560} height={1170}/><figcaption>01 · Yale MMATHS 2026</figcaption></figure><div><Image src="/media/instagram.png" alt="" width={42} height={42}/><span>FOLLOW ALONG</span><h2>More mathematics, in motion.</h2><p>Events, challenges, behind-the-scenes work, and the people helping Math Base grow.</p><a className="mb-button-light" href="https://www.instagram.com/math.base24/" target="_blank" rel="noreferrer">Open Instagram <span>↗</span></a></div></section>
  </main>;
}
