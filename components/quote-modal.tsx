'use client'

import { useState } from 'react'
import { X, Upload } from 'lucide-react'

const projectTypes = [
  '1 BHK Apartment',
  '2 BHK Apartment',
  '3 BHK Apartment',
  '4+ BHK Apartment',
  'Independent House',
  'Commercial Space'
]

const services = [
  'Modular Kitchen',
  'Custom Bedroom',
  'Living Room',
  'Bathroom Design',
  'Garden Landscaping',
  'Swimming Pool',
  'Complete Home Interior',
  'Customized Furniture'
]

interface QuoteModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    selectedServices: [],
    sft: '',
    budget: '',
    specifications: '',
  })

  const [fileNames, setFileNames] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(service)
        ? prev.selectedServices.filter(s => s !== service)
        : [...prev.selectedServices, service]
    }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map(f => f.name)
      setFileNames(prev => [...prev, ...newFiles])
    }
  }

  const removeFile = (index: number) => {
    setFileNames(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')

    try {
      // Get your form ID from https://formspree.io
      // 1. Sign up at formspree.io
      // 2. Create a new form for quotes
      // 3. Copy your form ID (looks like: f/xxxxx)
      // 4. Replace 'YOUR_QUOTE_FORM_ID' below with your actual form ID
      const FORMSPREE_FORM_ID = 'YOUR_QUOTE_FORM_ID'
      
      if (FORMSPREE_FORM_ID === 'YOUR_QUOTE_FORM_ID') {
        setSubmitMessage('⚠️ Please set up your Formspree form ID. Edit quote-modal.tsx and replace YOUR_QUOTE_FORM_ID with your actual form ID from formspree.io')
        setIsSubmitting(false)
        return
      }

      const form = e.currentTarget
      const formDataObj = new FormData(form)
      
      // Add selected services as comma-separated string
      formDataObj.append('selectedServices', formData.selectedServices.join(', '))
      
      // Submit to Formspree
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        body: formDataObj,
        headers: {
          'Accept': 'application/json',
        }
      })

      if (response.ok) {
        setSubmitMessage('✅ Quote request submitted successfully! We will contact you soon.')
        setFormData({
          name: '',
          email: '',
          phone: '',
          projectType: '',
          selectedServices: [],
          sft: '',
          budget: '',
          specifications: '',
        })
        setFileNames([])
        
        setTimeout(() => {
          onClose()
          setSubmitMessage('')
        }, 2000)
      } else {
        setSubmitMessage('❌ Error submitting form. Please try again.')
      }
    } catch (error) {
      setSubmitMessage('❌ Error submitting form. Please check your internet connection.')
    } finally {
      setIsSubmitting(false)
    }
  }
    } catch (error) {
      console.log('[v0] Error:', error)
      setSubmitMessage('Error submitting form. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl my-8" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-emerald-100">
          <h2 className="text-2xl font-bold text-emerald-950">Get Your Custom Quote</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-emerald-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-emerald-600" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8 overflow-y-auto max-h-[calc(100vh-200px)]">
          {submitMessage && (
            <div className={`mb-6 p-4 rounded-lg ${submitMessage.includes('successfully') ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
              {submitMessage}
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Project Type *</label>
              <select
                name="projectType"
                value={formData.projectType}
                onChange={(e) => setFormData(prev => ({ ...prev, projectType: e.target.value }))}
                className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                required
              >
                <option value="">Select Project Type</option>
                {projectTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Area (SFT)</label>
              <input
                type="number"
                name="sft"
                value={formData.sft}
                onChange={(e) => setFormData(prev => ({ ...prev, sft: e.target.value }))}
                className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                placeholder="Enter area in square feet"
              />
            </div>
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Budget Range</label>
              <select
                name="budget"
                value={formData.budget}
                onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
              >
                <option value="">Select Budget Range</option>
                <option value="Below 5 Lakhs">Below 5 Lakhs</option>
                <option value="5-10 Lakhs">5-10 Lakhs</option>
                <option value="10-20 Lakhs">10-20 Lakhs</option>
                <option value="20-50 Lakhs">20-50 Lakhs</option>
                <option value="50+ Lakhs">50+ Lakhs</option>
              </select>
            </div>
          </div>

          {/* Services */}
          <div className="mb-6">
            <label className="block text-emerald-950 font-semibold mb-3">Select Services Needed</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
              {services.map(service => (
                <button
                  key={service}
                  type="button"
                  onClick={() => handleServiceToggle(service)}
                  className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
                    formData.selectedServices.includes(service)
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'border border-emerald-200 text-emerald-700 hover:border-emerald-600'
                  }`}
                >
                  {service}
                </button>
              ))}
            </div>
          </div>

          {/* Specifications */}
          <div className="mb-6">
            <label className="block text-emerald-950 font-semibold mb-2">Specifications & Requirements</label>
            <textarea
              name="specifications"
              value={formData.specifications}
              onChange={(e) => setFormData(prev => ({ ...prev, specifications: e.target.value }))}
              className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 h-24 resize-none"
              placeholder="Describe your requirements, preferences, and any special requests..."
            />
          </div>

          {/* File Upload */}
          <div className="mb-6">
            <label className="block text-emerald-950 font-semibold mb-3">Upload Reference Images & Videos</label>
            <div className="border-2 border-dashed border-emerald-300 rounded-lg p-6 text-center hover:border-emerald-600 transition-colors cursor-pointer relative">
              <input
                type="file"
                name="files"
                multiple
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Upload className="mx-auto mb-2 text-emerald-600" size={28} />
              <p className="text-emerald-950 font-semibold text-sm">Click to upload or drag and drop</p>
              <p className="text-emerald-700/70 text-xs">PNG, JPG, MP4 up to 10MB each</p>
            </div>

            {fileNames.length > 0 && (
              <div className="mt-3 space-y-2">
                {fileNames.map((fileName, index) => (
                  <div key={index} className="flex items-center justify-between bg-emerald-50 p-2 rounded-lg">
                    <span className="text-emerald-900 text-sm">{fileName}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-emerald-600 hover:text-emerald-900"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Get Personalized Quote'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border-2 border-emerald-200 text-emerald-600 font-semibold rounded-lg hover:border-emerald-600 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
