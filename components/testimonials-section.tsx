'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Homeowner, Mumbai',
    content: 'Tatva Interiors transformed our dream home into reality. The attention to detail and quality of work is unmatched!',
    rating: 5,
    image: '/professional-man-diverse.png'
  },
  {
    name: 'Priya Verma',
    role: 'Restaurant Owner, Delhi',
    content: 'The restaurant design exceeded all our expectations. Our customers love the ambiance and Tatva did it perfectly on budget.',
    rating: 5,
    image: '/professional-woman-diverse.png'
  },
  {
    name: 'Amit Patel',
    role: 'Corporate Executive, Bangalore',
    content: 'Professional, creative, and reliable. Tatva delivered our office space on time with exceptional quality. Highly recommended!',
    rating: 5,
    image: '/professional-man.jpg'
  },
  {
    name: 'Sneha Gupta',
    role: 'Homeowner, Pune',
    content: 'The modular kitchen design is amazing. It has completely changed how I use my kitchen. Worth every penny!',
    rating: 5,
    image: '/elegant-professional-woman.png'
  }
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4">Client Testimonials</h2>
          <p className="text-lg text-emerald-700/70 max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience with Tatva Interiors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border border-emerald-100 hover:border-emerald-600 hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-emerald-950">{testimonial.name}</h3>
                    <p className="text-sm text-emerald-700">{testimonial.role}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-emerald-600 text-emerald-600" />
                ))}
              </div>

              <p className="text-emerald-800/80 leading-relaxed">&quot;{testimonial.content}&quot;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
