'use client'

import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-emerald-950 font-bold">T</span>
              </div>
              <div>
                <div className="font-bold text-lg">Tatva</div>
                <div className="text-xs text-emerald-300">Interiors</div>
              </div>
            </div>
            <p className="text-emerald-300 text-sm">
              Premium interior design solutions by Srinivasa Interiors & Furniture
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#services" className="hover:text-emerald-400 transition-colors">Services</Link></li>
              <li><Link href="#portfolio" className="hover:text-emerald-400 transition-colors">Portfolio</Link></li>
              <li><Link href="#quote" className="hover:text-emerald-400 transition-colors">Get Quote</Link></li>
              <li><Link href="#contact" className="hover:text-emerald-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-emerald-400 transition-colors cursor-pointer">Modular Kitchens</li>
              <li className="hover:text-emerald-400 transition-colors cursor-pointer">Custom Bedrooms</li>
              <li className="hover:text-emerald-400 transition-colors cursor-pointer">Garden Design</li>
              <li className="hover:text-emerald-400 transition-colors cursor-pointer">Swimming Pools</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <Facebook className="hover:text-emerald-400 cursor-pointer transition-colors" size={20} />
              <Instagram className="hover:text-emerald-400 cursor-pointer transition-colors" size={20} />
              <Twitter className="hover:text-emerald-400 cursor-pointer transition-colors" size={20} />
              <Linkedin className="hover:text-emerald-400 cursor-pointer transition-colors" size={20} />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-emerald-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-emerald-300">
              © 2024 Tatva Interiors. All rights reserved. By Srinivasa Interiors & Furniture
            </p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm">
              <Link href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-emerald-400 transition-colors">Terms & Conditions</Link>
            </div>
          </div>
        </div>

        {/* Company Info */}
        <div className="mt-8 pt-8 border-t border-emerald-800">
          <p className="text-xs text-emerald-300 text-center">
            Founded by Mr. Raj Sekhar (B.Tech, Diploma in Interiors)<br />
            Specialized in Modular Kitchens, Custom Bedrooms, Garden Landscaping, Swimming Pools & Advanced Home Interior Solutions
          </p>
        </div>
      </div>
    </footer>
  )
}
