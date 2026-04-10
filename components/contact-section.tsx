'use client'

import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4">Get In Touch</h2>
            <p className="text-lg text-emerald-700/70 mb-8">
              Have questions? We&apos;d love to hear from you. Contact us today for a free consultation.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Phone className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-emerald-950">Phone</p>
                  <p className="text-emerald-700">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-emerald-950">Email</p>
                  <p className="text-emerald-700">info@tatvainteriors.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-emerald-950">Address</p>
                  <p className="text-emerald-700">
                    Srinivasa Interiors & Furniture<br />
                    123 Design Street, City Center<br />
                    Major City, State 12345
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-emerald-950">Business Hours</p>
                  <p className="text-emerald-700">
                    Monday - Saturday: 10:00 AM - 6:00 PM<br />
                    Sunday: 12:00 PM - 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Quick Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-emerald-100">
            <h3 className="text-2xl font-bold text-emerald-950 mb-6">Quick Inquiry</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-emerald-950 font-semibold mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-emerald-950 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-emerald-950 font-semibold mb-2">Message</label>
                <textarea
                  className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 h-24 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
