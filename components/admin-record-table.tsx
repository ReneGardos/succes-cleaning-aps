"use client"

import { useMemo, useState, useTransition } from "react"
import { Trash2 } from "lucide-react"
import { deleteRecord, updateStatus } from "@/app/dashboard/admin/actions"

type RecordRow = Record<string, unknown>
type Field = { key: string; label: string }

type Props = {
  records: RecordRow[]
  fields: Field[]
  statusTable?: "leads" | "quotes" | "jobs"
  statusOptions?: { value: string; label: string }[]
  deleteTable?: "contact_requests" | "leads" | "quotes" | "jobs"
}

const dateFormatter = new Intl.DateTimeFormat("da-DK", { dateStyle: "medium", timeStyle: "short" })

function formatValue(key: string, value: unknown) {
  if (value === null || value === undefined || value === "") return "-"
  if (key.endsWith("_at") || key.startsWith("scheduled") || key === "valid_until") {
    const date = new Date(String(value))
    return Number.isNaN(date.getTime()) ? String(value) : dateFormatter.format(date)
  }
  if (key === "total") return `${Number(value).toLocaleString("da-DK")} kr.`
  return String(value)
}

export default function AdminRecordTable({ records, fields, statusTable, statusOptions, deleteTable }: Props) {
  const [query, setQuery] = useState("")
  const [rows, setRows] = useState(records)
  const [message, setMessage] = useState("")
  const [pending, startTransition] = useTransition()

  const filtered = useMemo(
    () => rows.filter((record) => Object.values(record).some((value) => String(value ?? "").toLowerCase().includes(query.toLowerCase()))),
    [rows, query],
  )

  function changeStatus(id: string, status: string) {
    if (!statusTable) return
    startTransition(async () => {
      const result = await updateStatus(statusTable, id, status)
      if (result.ok) {
        setRows((current) => current.map((row) => (row.id === id ? { ...row, status } : row)))
        setMessage("Status opdateret")
      } else setMessage(result.message ?? "Kunne ikke opdatere status")
    })
  }

  function remove(id: string) {
    if (!deleteTable || !window.confirm("Vil du slette denne post permanent?")) return
    startTransition(async () => {
      const result = await deleteRecord(deleteTable, id)
      if (result.ok) {
        setRows((current) => current.filter((row) => row.id !== id))
        setMessage("Posten er slettet")
      } else setMessage(result.message ?? "Kunne ikke slette posten")
    })
  }

  return (
    <div className="admin-record-table-wrap">
      <div className="admin-record-toolbar">
        <label htmlFor="admin-record-search">Søg i poster</label>
        <input id="admin-record-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Navn, email eller status" />
      </div>
      <p className="sr-only" role="status" aria-live="polite">{message}</p>
      {filtered.length ? (
        <div className="admin-record-list" aria-busy={pending}>
          {filtered.map((record, index) => {
            const id = String(record.id ?? index)
            return (
              <article className="admin-record" key={id}>
                {fields.filter(({ key }) => record[key] !== null && record[key] !== undefined && record[key] !== "").map(({ key, label }) => (
                  <div key={key}>
                    <small>{label}</small>
                    <strong>{formatValue(key, record[key])}</strong>
                  </div>
                ))}
                {(statusTable || deleteTable) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {statusTable && statusOptions && (
                      <label className="flex flex-col gap-1">
                        <small>Status</small>
                        <select
                          value={String(record.status ?? "")}
                          onChange={(event) => changeStatus(id, event.target.value)}
                          disabled={pending}
                          className="min-h-10 rounded-md border border-border bg-background px-2 text-sm text-foreground"
                        >
                          {statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                        </select>
                      </label>
                    )}
                    {deleteTable && (
                      <button type="button" onClick={() => remove(id)} disabled={pending} className="inline-flex min-h-10 items-center gap-1 rounded-md border border-border px-3 text-sm text-foreground hover:bg-muted">
                        <Trash2 className="size-4" aria-hidden="true" /> Slet
                      </button>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      ) : (
        <div className="admin-empty-state admin-empty-state-compact"><strong>0</strong><span>matchende poster</span><p>Prøv en anden søgning.</p></div>
      )}
    </div>
  )
}
