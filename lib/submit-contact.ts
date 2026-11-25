const fallbackError = "Beskeden kunne ikke sendes. Prøv igen, eller ring til os på +45 50 90 79 07."

/**
 * Posts a contact/quote submission and always resolves with a Danish message,
 * also when the server or network returns something that isn't JSON.
 */
export async function submitContact(payload: Record<string, unknown>): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    })
    const result = (await response.json().catch(() => null)) as { message?: string } | null
    if (!response.ok) return { ok: false, message: result?.message ?? fallbackError }
    return { ok: true, message: result?.message ?? "Tak for din henvendelse. Vi vender tilbage hurtigst muligt." }
  } catch {
    return { ok: false, message: "Ingen forbindelse. Tjek dit internet og prøv igen, eller ring til os på +45 50 90 79 07." }
  }
}
