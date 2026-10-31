"use client"

import { useState } from "react"
import Link from "next/link"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
    website: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFeedback("")
    setError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(formState),
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message ?? "Beskeden kunne ikke sendes.")
      }

      setFormState({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
        website: "",
      })
      setFeedback(result.message ?? "Tak for din henvendelse. Vi vender tilbage hurtigst muligt.")
      setIsSubmitted(true)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Beskeden kunne ikke sendes.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <main className="bootstrap-page contact-page">
      {/* Hero Section */}
      <section className="bootstrap-hero contact-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Kontakt Os
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-foreground">
            Lad os <span className="text-gold-gradient">høre fra dig</span>
          </h1>
          <p className="mt-6 mx-auto max-w-2xl text-muted-foreground text-lg leading-relaxed">
            Har du spørgsmål eller ønsker du et uforpligtende tilbud? Udfyld formularen eller kontakt os direkte.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                  Kontaktoplysninger
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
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
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Email</div>
                      <a href="mailto:info@succescleaning.dk" className="text-muted-foreground hover:text-primary transition-colors">
                        info@succescleaning.dk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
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

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Åbningstider</div>
                      <div className="text-muted-foreground">
                        Man - Fre: 07:00 - 17:00<br />
                        Weekend: Efter aftale
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="p-6 rounded-lg bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-3">Hurtig kontakt?</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Ring til os direkte for hurtig svar på dine spørgsmål.
                </p>
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-gold-dark">
                  <Link href="tel:+4521127055">
                    <Phone className="mr-2 h-4 w-4" />
                    Ring nu
                  </Link>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="p-8 rounded-xl bg-card border border-border">
                <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                  Send os en besked
                </h2>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-6">
                      <CheckCircle2 className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Tak for din henvendelse!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {feedback || "Vi vender tilbage til dig hurtigst muligt."}
                    </p>
                    <Button
                      onClick={() => {
                        setIsSubmitted(false)
                        setFeedback("")
                      }}
                      variant="outline"
                    >
                      Send en ny besked
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formState.website}
                      onChange={handleChange}
                      className="hidden"
                      aria-hidden="true"
                    />
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                          Navn *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                          placeholder="Dit navn"
                        />
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                          Virksomhed
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formState.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                          placeholder="Virksomhedsnavn"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                          placeholder="din@email.dk"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                          Telefon
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formState.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                          placeholder="+45 00 00 00 00"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                        Hvilken service er du interesseret i?
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formState.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                      >
                        <option value="">Vælg en service</option>
                        <option value="kontor">Kontorrengøring</option>
                        <option value="industri">Industri Rengøring</option>
                        <option value="trappe">Trapperengøring</option>
                        <option value="andet">Skræddersyet løsning</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Besked *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none text-base"
                        placeholder="Fortæl os om jeres rengøringsbehov..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-primary-foreground hover:bg-gold-dark min-h-[48px] text-base font-medium"
                    >
                      {isSubmitting ? (
                        "Sender..."
                      ) : (
                        <>
                          Send besked
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>

                    {error && (
                      <p className="text-sm text-destructive text-center" role="alert">
                        {error}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl overflow-hidden border border-border h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2222.5!2d9.55!3d56.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTbCsDEwJzEyLjAiTiA5wrAzMycwMC4wIkU!5e0!3m2!1sda!2sdk!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Success Cleaning lokation"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
