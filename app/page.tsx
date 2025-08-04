"use client"

import Image from "next/image"
import Link from "next/link"
import ContactForm from "./components/contact-form"
import CallbackModal from "./components/callback-modal"
import { useState } from "react"

export default function HomePage() {
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false)

  return (
    <div className="text-gray-800 font-sans bg-white">
      {/* Hero Section */}
      <section className="bg-green-900 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Image
            src="/images/berg-finance-logo.png"
            alt="Berg Finance Logo"
            width={200}
            height={160}
            className="h-20 w-auto mx-auto mb-6"
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Starkes Finanz-Leadership für wachsende Unternehmen.</h1>
          <p className="text-lg md:text-xl mb-6">
            Ich bringe Struktur, Klarheit und Effizienz in Ihre Finanzabteilung – mit Erfahrung, Weitblick und modernen
            Tools.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="mailto:daniel@berg-ams.de"
              className="bg-white text-green-900 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition-colors"
            >
              E-Mail schreiben
            </Link>
            <button
              onClick={() => setIsCallbackModalOpen(true)}
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-900 transition-colors"
            >
              Rückruf anfordern
            </button>
          </div>
        </div>
      </section>

      {/* Über mich */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-semibold text-green-900 mb-4">Wer ich bin</h2>
            <p className="text-gray-800 mb-4">
              Ich bin Daniel Berg, ein erfahrener Finanz-Experte mit über einem Jahrzehnt Erfahrung in Startups und
              KMUs. Ich habe Finanz-Teams aufgebaut und geführt, Prozesse automatisiert und klare
              Entscheidungsgrundlagen geschaffen – immer pragmatisch und technologieoffen.
            </p>
            <p className="italic text-green-800">
              „Der Finanz-Bereich ist das Herz jeder Organisation. Alles läuft hier zusammen – und muss von hier
              koordiniert werden."
            </p>
          </div>
          <Image
            src="/images/daniel-berg-portrait.jpg"
            alt="Daniel Berg Portrait"
            width={400}
            height={600}
            className="rounded-xl shadow-lg w-full h-auto"
          />
        </div>
      </section>

      {/* Leistungen */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-green-900 mb-12">Wie ich Sie unterstütze</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">Interim-CFO</h3>
              <p className="text-gray-700">Temporäre Führungsrolle bei Wachstum, Umbruch oder Exit.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">Beratung & Strategie</h3>
              <p className="text-gray-700">Strukturaufbau, Budgetierung, KPIs, Investor-Readiness.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">Hands-on Umsetzung</h3>
              <p className="text-gray-700">Tool-Einführung (Excel, Power BI, KI), Team-Coaching & Prozesse.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-semibold text-green-900 mb-4">
              Typische Ausgangssituationen meiner Mandanten
            </h2>
            <ul className="list-disc list-inside text-gray-800 space-y-2">
              <li>Schnelles Wachstum – veraltete Finanzprozesse bremsen das Unternehmen.</li>
              <li>Kein strukturiertes Reporting, Forecasting oder Budget vorhanden.</li>
              <li>Das Team arbeitet mit Excel-Versionen aus 2010 – moderne BI-/KI-Ansätze fehlen.</li>
              <li>Sie brauchen jemanden, der berät und direkt mit anpackt.</li>
            </ul>
          </div>

          {/* Kontaktformular */}
          <div id="kontakt">
            <h2 className="text-2xl font-semibold text-green-900 mb-4">Schnell ins Gespräch kommen</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Callback Modal */}
      <CallbackModal isOpen={isCallbackModalOpen} onClose={() => setIsCallbackModalOpen(false)} />

      {/* Footer */}
      <footer className="bg-gray-100 py-10 text-center text-sm text-gray-500">
        <p>&copy; 2025 Daniel Berg – Berg Finance</p>
        <p>
          <Link href="/cv.html" className="underline text-green-800">
            Lebenslauf anzeigen
          </Link>
        </p>
      </footer>
    </div>
  )
}
