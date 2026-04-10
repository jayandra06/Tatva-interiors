'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import ContactModal from './contact-modal'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <header className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-900 rounded-lg flex items-center justify-center transform transition-transform group-hover:scale-110">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <div className="hidden md:flex flex-col">
              <span className="text-emerald-900 font-bold text-lg leading-none">Tatva</span>
              <span className="text-emerald-600 text-xs font-semibold">Interiors</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-emerald-900 hover:text-emerald-600 transition-colors">Services</Link>
            <Link href="/portfolio" className="text-emerald-900 hover:text-emerald-600 transition-colors">Portfolio</Link>
            <Link href="#quote" className="text-emerald-900 hover:text-emerald-600 transition-colors">Get Quote</Link>
            <Link href="#testimonials" className="text-emerald-900 hover:text-emerald-600 transition-colors">Testimonials</Link>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} className="text-emerald-900" /> : <Menu size={24} className="text-emerald-900" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-emerald-100 py-4 px-4 space-y-3 animate-in fade-in-0 slide-in-from-top-2">
            <Link href="#services" className="block text-emerald-900 hover:text-emerald-600 py-2">Services</Link>
            <Link href="/portfolio" className="block text-emerald-900 hover:text-emerald-600 py-2">Portfolio</Link>
            <Link href="#quote" className="block text-emerald-900 hover:text-emerald-600 py-2">Get Quote</Link>
            <Link href="#testimonials" className="block text-emerald-900 hover:text-emerald-600 py-2">Testimonials</Link>
            <button 
              onClick={() => {
                setIsModalOpen(true)
                setIsOpen(false)
              }}
              className="w-full px-6 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg"
            >
              Contact Us
            </button>
          </div>
        )}
      </nav>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </header>
  )
}
