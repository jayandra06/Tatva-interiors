'use client'

import { useState } from 'react'
import { Upload, X } from 'lucide-react'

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

export default function QuoteSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    selectedServices: [],
    sft: '',
    budget: '',
    specifications: '',
    files: []
  })

  const [fileNames, setFileNames] = useState<string[]>([])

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
      setFormData(prev => ({
        ...prev,
        files: [...prev.files, ...Array.from(e.target.files!)]
      }))
    }
  }

  const removeFile = (index: number) => {
    setFileNames(prev => prev.filter((_, i) => i !== index))
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Quote Request:', formData)
    alert('Quote request submitted! We will contact you soon.')
  }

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

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Project Type</label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData(prev => ({ ...prev, projectType: e.target.value }))}
                className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Area (SFT)</label>
              <input
                type="number"
                value={formData.sft}
                onChange={(e) => setFormData(prev => ({ ...prev, sft: e.target.value }))}
                className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                placeholder="Enter area in square feet"
              />
            </div>
            <div>
              <label className="block text-emerald-950 font-semibold mb-2">Budget Range</label>
              <select
                value={formData.budget}
                onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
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
          <div className="mb-8">
            <label className="block text-emerald-950 font-semibold mb-4">Select Services Needed</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {services.map(service => (
                <button
                  key={service}
                  type="button"
                  onClick={() => handleServiceToggle(service)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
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
          <div className="mb-8">
            <label className="block text-emerald-950 font-semibold mb-2">Specifications & Requirements</label>
            <textarea
              value={formData.specifications}
              onChange={(e) => setFormData(prev => ({ ...prev, specifications: e.target.value }))}
              className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 h-32 resize-none"
              placeholder="Describe your requirements, preferences, and any special requests..."
            />
          </div>

          {/* File Upload */}
          <div className="mb-8">
            <label className="block text-emerald-950 font-semibold mb-4">Upload Reference Images & Videos</label>
            <div className="border-2 border-dashed border-emerald-300 rounded-lg p-8 text-center hover:border-emerald-600 transition-colors cursor-pointer relative">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Upload className="mx-auto mb-3 text-emerald-600" size={32} />
              <p className="text-emerald-950 font-semibold">Click to upload or drag and drop</p>
              <p className="text-emerald-700/70 text-sm">PNG, JPG, MP4 up to 10MB each</p>
            </div>

            {fileNames.length > 0 && (
              <div className="mt-4 space-y-2">
                {fileNames.map((fileName, index) => (
                  <div key={index} className="flex items-center justify-between bg-emerald-50 p-3 rounded-lg">
                    <span className="text-emerald-900">{fileName}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-emerald-600 hover:text-emerald-900"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Get Personalized Quote
          </button>
        </form>
      </div>
    </section>
  )
}
