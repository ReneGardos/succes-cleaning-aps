import Link from "next/link"

const industries = [
  ["Kontor & administration", "Skab rene, rolige arbejdsdage med faste rutiner, synlige standarder og fleksibel rengøring uden for åbningstid.", "kontor"],
  ["Detail & butik", "Et rent butiksmiljø giver kunderne et bedre førstehåndsindtryk. Vi tilpasser opgaven til åbningstider, trafik og sæson.", "detail"],
  ["Industri & produktion", "Sikker og systematisk rengøring af produktionsområder, lager, personalefaciliteter og fællesarealer.", "industri"],
  ["Sundhed & klinik", "Hygiejne, dokumentation og respekt for mennesker er i centrum i klinikker, behandlingsrum og sundhedsmiljøer.", "sundhed"],
  ["Ejendomme & bolig", "Stabil trappevask, flytterengøring, vinduer og løbende ejendomsservice for boligforeninger og udlejere.", "ejendom"],
  ["Byggeri & renovering", "Byggerengøring fra grov oprydning til aflevering, så projektet står klart og præsentabelt til tiden.", "byggeri"],
] as const

export default function BrancherPage() {
  return <main className="bootstrap-page"><section className="bootstrap-hero"><div className="bootstrap-container"><span className="bootstrap-eyebrow">Brancher</span><h1>Rengøring, der passer til jeres hverdag.</h1><p>Fra kontoret i Aarhus til produktionshallen i Herning leverer vi professionel rengøring og facility service i hele Midtjylland.</p><div className="bootstrap-actions"><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Indhent tilbud</Link><Link className="bootstrap-btn bootstrap-btn-outline" href="/services">Se services</Link></div></div></section><section className="bootstrap-container bootstrap-section"><div className="bootstrap-section-heading"><span className="bootstrap-eyebrow">Specialister i hverdagen</span><h2>Én partner. Flere brancher.</h2><p>Vi starter med jeres behov, arbejdsgange og kvalitetskrav — og bygger en løsning, der kan skaleres.</p></div><div className="bootstrap-card-grid">{industries.map(([title, text, id]) => <article className="bootstrap-card" id={id} key={title}><span className="bootstrap-card-number">0{industries.findIndex((item) => item[0] === title) + 1}</span><h3>{title}</h3><p>{text}</p><Link href="/kontakt">Tal med os</Link></article>)}</div></section><section className="bootstrap-callout"><div className="bootstrap-container bootstrap-callout-inner"><div><span className="bootstrap-eyebrow">Midtjylland</span><h2>Har I brug for en fast rengøringspartner?</h2><p>Vi kommer gerne forbi og gennemgår jeres lokaler, rutiner og forventninger.</p></div><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Book en gennemgang</Link></div></section></main>
}
