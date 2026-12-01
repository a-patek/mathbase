const mediaLinks = [
  {
    name: "The South Asian Times",
    href: "https://thesouthasiantimes.info/New-Jersey/news/making-advanced-mathematics-accessible-to-high-schoolers/10637",
  },
  {
    name: "Youth Today",
    href: "https://youthtoday.org/2026/11/mathbase-grew-out-math-opportunities-wanted-school/",
  },
  {
    name: "TAPinto",
    href: "https://www.tapinto.net/towns/hamilton-and-robbinsville/sections/education/articles/why-robbinsville-high-school-students-created-app-that-now-reaches-thousands",
  },
];

function TickerLinks({ hidden = false }: { hidden?: boolean }) {
  return <div className="mb-media-ticker-group" aria-hidden={hidden || undefined}>
    {mediaLinks.map((source) => <a key={source.name} href={source.href} target="_blank" rel="noreferrer" tabIndex={hidden ? -1 : undefined}><i/>{source.name}<span>Featured story</span></a>)}
  </div>;
}

export default function MediaTicker() {
  return <aside className="mb-media-ticker" aria-label="MathBase media coverage">
    <div className="mb-media-ticker-label"><span>IN THE PRESS</span><strong>MathBase in the news</strong></div>
    <div className="mb-media-ticker-window"><div className="mb-media-ticker-track"><TickerLinks/><TickerLinks hidden/></div></div>
  </aside>;
}
