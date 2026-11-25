export const timeZone = "Europe/Copenhagen"

/** Converts a date ("2026-11-25") and time ("07:30") in Danish local time to an ISO UTC string. */
export function copenhagenToIso(date: string, time: string) {
  const utcGuess = new Date(`${date}T${time || "00:00"}:00Z`)
  if (Number.isNaN(utcGuess.getTime())) return null
  const asLocal = new Date(utcGuess.toLocaleString("en-US", { timeZone }))
  const asUtc = new Date(utcGuess.toLocaleString("en-US", { timeZone: "UTC" }))
  return new Date(utcGuess.getTime() - (asLocal.getTime() - asUtc.getTime())).toISOString()
}

export const dayKey = (iso: string) => new Date(iso).toLocaleDateString("sv-SE", { timeZone })
export const formatDay = (iso: string) => new Date(iso).toLocaleDateString("da-DK", { timeZone, weekday: "long", day: "numeric", month: "long" })
export const formatTime = (iso: string) => new Date(iso).toLocaleTimeString("da-DK", { timeZone, hour: "2-digit", minute: "2-digit" })
