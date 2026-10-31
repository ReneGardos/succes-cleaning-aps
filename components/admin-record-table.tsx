"use client"

import { useMemo, useState } from "react"

type RecordRow = Record<string, unknown>

export default function AdminRecordTable({ records }: { records: RecordRow[] }) {
  const [query, setQuery] = useState("")
  const filtered = useMemo(() => records.filter((record) => Object.values(record).some((value) => String(value ?? "").toLowerCase().includes(query.toLowerCase()))), [records, query])
  return <div className="admin-record-table-wrap"><div className="admin-record-toolbar"><label htmlFor="admin-record-search">Søg i poster</label><input id="admin-record-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Navn, email eller status" /></div>{filtered.length ? <div className="admin-record-list">{filtered.map((record, index) => <article className="admin-record" key={String(record.id ?? index)}>{Object.entries(record).filter(([key, value]) => !["id", "updated_at", "profile_id", "owner_id", "service_id"].includes(key) && value !== null && value !== "").slice(0, 5).map(([key, value]) => <div key={key}><small>{key.replaceAll("_", " ")}</small><strong>{String(value)}</strong></div>)}</article>)}</div> : <div className="admin-empty-state admin-empty-state-compact"><strong>0</strong><span>matchende poster</span><p>Prøv en anden søgning.</p></div>}</div>
}
