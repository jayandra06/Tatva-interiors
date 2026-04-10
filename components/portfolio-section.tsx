'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const portfolioItems = [
  {
    title: 'Modern Luxury Living Room',
    category: 'Living Room',
    image: '/luxury-interior-design-modern-living-room.jpg'
  },
  {
    title: 'Penthouse Design',
    category: 'Full Interior',
    image: '/luxury-penthouse-interior-design-modern.jpg'
  },
  {
    title: 'Corporate Office Space',
    category: 'Commercial',
    image: '/modern-office-interior-design-corporate.jpg'
  },
  {
    title: 'Hotel Lobby Design',
    category: 'Hospitality',
    image: '/luxury-hotel-lobby-interior-design.jpg'
  },
  {
    title: 'Minimalist Apartment',
    category: 'Residential',
    image: '/minimalist-apartment-interior-design-clean.jpg'
  },
  {
    title: 'Fine Dining Restaurant',
    category: 'Commercial',
    image: '/luxury-restaurant-interior-design-dining.jpg'
  }
]

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4">Our Portfolio</h2>
          <p className="text-lg text-emerald-700/70 max-w-2xl mx-auto">
            Explore our stunning collection of completed projects showcasing our design excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-xl overflow-hidden h-72 cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-200 text-sm">{item.category}</span>
                  <ArrowRight className="text-emerald-400 group-hover:translate-x-2 transition-transform" size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/portfolio" className="inline-block px-8 py-3 border-2 border-emerald-600 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-all">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  )
}
