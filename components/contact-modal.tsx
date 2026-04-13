'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    remarks: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')

    try {
      // Get your form ID from https://formspree.io
      // 1. Sign up at formspree.io
      // 2. Create a new form
      // 3. Copy your form ID (looks like: f/xxxxx)
      // 4. Replace 'YOUR_CONTACT_FORM_ID' below with your actual form ID
      const FORMSPREE_FORM_ID = 'YOUR_CONTACT_FORM_ID'
      
      if (FORMSPREE_FORM_ID === 'YOUR_CONTACT_FORM_ID') {
        setSubmitMessage('⚠️ Please set up your Formspree form ID first. Check the contact-modal.tsx file.')
        setIsSubmitting(false)
        return
      }

      const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitMessage('✅ Message sent successfully! We will get back to you soon.')
        setFormData({ name: '', email: '', phone: '', remarks: '' })
        setTimeout(() => onClose(), 2000)
      } else {
        setSubmitMessage('❌ Error sending message. Please try again.')
      }
    } catch (error) {
      setSubmitMessage('❌ Error sending message. Please check your internet connection.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-in fade-in-0 scale-in-95">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-emerald-100">
          <h2 className="text-2xl font-bold text-emerald-950">Contact Us</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-emerald-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-emerald-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-emerald-950 font-semibold mb-2">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="block text-emerald-950 font-semibold mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-emerald-950 font-semibold mb-2">Phone *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
              placeholder="+91 98765 43210"
            />
          </div>

          <div>
            <label className="block text-emerald-950 font-semibold mb-2">Remarks</label>
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 resize-none"
              placeholder="Tell us about your project..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
