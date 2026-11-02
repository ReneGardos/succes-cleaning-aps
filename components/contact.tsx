"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Send } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
    website: "",
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [feedback, setFeedback] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")
    setFeedback("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(formData),
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message ?? "Beskeden kunne ikke sendes.")
      }

      setFormData({ name: "", email: "", phone: "", company: "", service: "", message: "", website: "" })
      setStatus("success")
      setFeedback(result.message ?? "Tak for din henvendelse! Vi kontakter dig hurtigst muligt.")
    } catch (error) {
      setStatus("error")
      setFeedback(error instanceof Error ? error.message : "Beskeden kunne ikke sendes.")
    }
  }

  return (
    <section id="kontakt" className="py-20 sm:py-28 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Kontakt Os
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground">
            Få et{" "}
            <span className="text-gold-gradient">Gratis Tilbud</span>
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground text-lg">
            Udfyld formularen nedenfor, og vi vender tilbage inden for 24 timer med et skræddersyet tilbud.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Kontaktinformation
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 flex-shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Telefon</div>
                    <a href="tel:+4521127055" className="text-muted-foreground hover:text-primary transition-colors">
                      +45 21 12 70 55
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 flex-shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Email</div>
                    <a href="mailto:info@successcleaningaps.dk" className="text-muted-foreground hover:text-primary transition-colors">
                      info@successcleaningaps.dk
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 flex-shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Adresse</div>
                    <div className="text-muted-foreground">
                      Tingvejen 14<br />
                      8600 Silkeborg
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Business hours */}
            <div className="p-6 rounded-lg bg-card border border-border">
              <h4 className="font-medium text-foreground mb-4">Åbningstider</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mandag - Fredag</span>
                  <span className="text-foreground">07:00 - 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lørdag</span>
                  <span className="text-foreground">08:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Søndag</span>
                  <span className="text-foreground">Lukket</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-6 shadow-xl shadow-primary/5 sm:p-8"><div className="mb-8 border-b border-border pb-6"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Start her</p><h3 className="mt-2 text-2xl font-semibold text-foreground">Fortæl os om opgaven</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Vi svarer hurtigt og finder en løsning, der passer til jeres hverdag.</p></div>
              <div className="space-y-6">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Navn *
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Dit fulde navn"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="min-h-[48px] bg-input border-border text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="din@email.dk"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="min-h-[48px] bg-input border-border text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    Telefon
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+45 12 34 56 78"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="min-h-[48px] bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Besked *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Fortæl os om jeres rengøringsbehov..."
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={status === "submitting"}
                  className="w-full bg-primary text-primary-foreground hover:bg-gold-dark min-h-[48px]"
                >
                  {status === "submitting" ? "Sender..." : "Få et gratis tilbud"}
                  {status !== "submitting" && <Send className="ml-2 h-5 w-5" />}
                </Button>

                {feedback && (
                  <p
                    className={`text-sm text-center ${status === "error" ? "text-destructive" : "text-primary"}`}
                    role="status"
                    aria-live="polite"
                  >
                    {feedback}
                  </p>
                )}
                
                <p className="text-xs text-muted-foreground text-center">
                  Ved at indsende denne formular accepterer du vores privatlivspolitik.
                </p>
              </div>
            </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
