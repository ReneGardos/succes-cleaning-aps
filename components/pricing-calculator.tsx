"use client"

import Link from "next/link"
import { useMemo, useState } from "react"

const rates = { kontor: 42, industri: 55, ejendom: 36, facility: 64 }

export default function PricingCalculator() {
  const [type, setType] = useState<keyof typeof rates>("kontor")
  const [area, setArea] = useState(250)
  const [frequency, setFrequency] = useState(5)
  const estimate = useMemo(() => Math.max(1200, Math.round(area * rates[type] * frequency / 4.33)), [area, frequency, type])
  return <div className="pricing-calculator"><div className="pricing-calculator-form"><div className="pricing-field"><label htmlFor="pricing-type">Type af opgave</label><select id="pricing-type" value={type} onChange={(event) => setType(event.target.value as keyof typeof rates)}><option value="kontor">Kontor</option><option value="industri">Industri og produktion</option><option value="ejendom">Ejendom og bolig</option><option value="facility">Facility service</option></select></div><div className="pricing-field"><label htmlFor="pricing-area">Areal: {area} m²</label><input id="pricing-area" type="range" min="50" max="5000" step="50" value={area} onChange={(event) => setArea(Number(event.target.value))} /></div><div className="pricing-field"><label htmlFor="pricing-frequency">Frekvens</label><select id="pricing-frequency" value={frequency} onChange={(event) => setFrequency(Number(event.target.value))}><option value="1">1 gang om ugen</option><option value="3">3 gange om ugen</option><option value="5">Hver hverdag</option><option value="7">Dagligt inkl. weekend</option></select></div></div><aside className="pricing-result"><span className="bootstrap-eyebrow">Vejledende estimat</span><strong>{estimate.toLocaleString("da-DK")} kr.</strong><small>pr. måned ekskl. moms</small><p>Den endelige pris afhænger af lokaler, materialer, adgangsforhold og ønsket kvalitetsniveau.</p><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Få et konkret tilbud</Link></aside></div>
}
