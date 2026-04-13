'use client'

import { useState } from 'react'
import QuoteModal from './quote-modal'

export default function QuoteSection() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)

  return (
    <section id="quote" className="py-20 bg-gradient-to-b from-white to-emerald-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4">Get Your Custom Quote</h2>
          <p className="text-lg text-emerald-700/70">
            Tell us about your project and receive a personalized quote from our design experts
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <p className="text-lg text-emerald-700 mb-6">
            Click the button below to open our detailed quote form. Fill in your project details and we&apos;ll get back to you with a personalized quote.
          </p>
          <button
            onClick={() => setIsQuoteModalOpen(true)}
            className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Open Quote Form
          </button>
        </div>
      </div>

      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </section>
  )
}
