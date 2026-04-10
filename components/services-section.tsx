'use client'

import { Sofa, Utensils, Leaf, Waves, Home, Settings } from 'lucide-react'

const services = [
  {
    icon: Utensils,
    title: 'Modular Kitchens',
    description: 'Sleek, functional kitchens designed for modern living with premium finishes and smart storage solutions.'
  },
  {
    icon: Sofa,
    title: 'Custom Bedrooms',
    description: 'Luxurious bedroom designs tailored to your style, ensuring comfort and elegance in your personal sanctuary.'
  },
  {
    icon: Home,
    title: 'Home Interiors',
    description: 'Complete interior solutions transforming every room into a masterpiece of design and functionality.'
  },
  {
    icon: Leaf,
    title: 'Garden & Landscaping',
    description: 'Outdoor spaces that blend nature with design, creating serene gardens and beautiful landscapes.'
  },
  {
    icon: Waves,
    title: 'Swimming Pools',
    description: 'Bespoke swimming pool designs with advanced features and luxurious finishes for ultimate relaxation.'
  },
  {
    icon: Settings,
    title: 'Customization',
    description: 'Fully customizable solutions tailored to your needs, preferences, and budget for perfect results.'
  }
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4">Our Services</h2>
          <p className="text-lg text-emerald-700/70 max-w-2xl mx-auto">
            From concept to completion, we deliver premium interior and exterior solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-xl border border-emerald-100 bg-gradient-to-br from-emerald-50/50 to-white hover:border-emerald-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-emerald-950 mb-3">{service.title}</h3>
                <p className="text-emerald-700/70">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
