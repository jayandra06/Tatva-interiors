'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronRight, Sparkles } from 'lucide-react'
import QuoteModal from './quote-modal'

export default function HeroSection() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)
  return (
    <section className="min-h-screen pt-20 bg-gradient-to-b from-emerald-50 via-white to-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-in fade-in-0 slide-in-from-left-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span className="text-emerald-600 font-semibold text-sm">Premium Interior Solutions</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-emerald-950 leading-tight">
              Transform Your Space Into Art
            </h1>
            
            <p className="text-lg text-emerald-800/70">
              Experience luxury interior design with Tatva Interiors. From modular kitchens to custom bedrooms, swimming pools, and landscape design—we create spaces that reflect your vision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => setIsQuoteModalOpen(true)}
                className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg font-semibold hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                Get Your Quote <ChevronRight size={20} />
              </button>
              <a href="/portfolio" className="px-8 py-3 border-2 border-emerald-600 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition-all flex items-center justify-center">
                View Portfolio
              </a>
            </div>

            <div className="flex gap-8 pt-8">
              <div>
                <div className="text-3xl font-bold text-emerald-950">500+</div>
                <div className="text-sm text-emerald-700">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-950">15+</div>
                <div className="text-sm text-emerald-700">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-950">1000+</div>
                <div className="text-sm text-emerald-700">Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full animate-in fade-in-0 slide-in-from-right-2">
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/luxury-interior-design-modern-living-room.jpg"
                alt="Luxury Interior Design"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>

      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </section>
  )
}
