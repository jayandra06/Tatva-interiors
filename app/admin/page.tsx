'use client'

import { useState } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { Upload, Trash2, Eye, EyeOff } from 'lucide-react'

interface ProjectFormData {
  title: string
  category: string
  description: string
  images: File[]
}

export default function AdminPanel() {
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    category: '',
    description: '',
    images: []
  })
  const [projects, setProjects] = useState<any[]>([])
  const [previewImages, setPreviewImages] = useState<string[]>([])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'admin123') {
      setIsAuthenticated(true)
      setPassword('')
    } else {
      alert('Invalid password')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setPassword('')
    setFormData({ title: '', category: '', description: '', images: [] })
    setPreviewImages([])
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setFormData(prev => ({ ...prev, images: [...prev.images, ...files] }))
    
    // Create previews
    files.forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImages(prev => [...prev, reader.result as string])
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
    setPreviewImages(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.category || !formData.description || formData.images.length === 0) {
      alert('Please fill all fields and upload at least one image')
      return
    }

    const newProject = {
      id: Date.now(),
      ...formData,
      images: previewImages
    }

    setProjects(prev => [...prev, newProject])
    setFormData({ title: '', category: '', description: '', images: [] })
    setPreviewImages([])
    alert('Project added successfully!')
  }

  const deleteProject = (id: number) => {
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  if (!isAuthenticated) {
    return (
      <main>
        <Navigation />
        <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-emerald-50 to-white pt-20">
          <div className="max-w-md w-full mx-4">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-emerald-100">
              <h1 className="text-3xl font-bold text-emerald-950 mb-2 text-center">Admin Panel</h1>
              <p className="text-emerald-700/70 text-center mb-8">Sign in to manage portfolio</p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-emerald-950 font-semibold mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                      placeholder="Enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                >
                  Login
                </button>
              </form>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main>
      <Navigation />
      <section className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-emerald-950">Admin Panel - Portfolio Manager</h1>
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all"
            >
              Logout
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-emerald-100 sticky top-24">
                <h2 className="text-2xl font-bold text-emerald-950 mb-6">Add New Project</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-emerald-950 font-semibold mb-2">Project Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                      placeholder="e.g., Modern Kitchen Design"
                    />
                  </div>

                  <div>
                    <label className="block text-emerald-950 font-semibold mb-2">Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                    >
                      <option value="">Select Category</option>
                      <option value="Kitchen">Modular Kitchen</option>
                      <option value="Bedroom">Custom Bedroom</option>
                      <option value="Living Room">Living Room</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Garden">Garden & Landscaping</option>
                      <option value="Swimming Pool">Swimming Pool</option>
                      <option value="Hospitality">Hospitality</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-emerald-950 font-semibold mb-2">Description *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 resize-none"
                      placeholder="Describe the project..."
                    />
                  </div>

                  <div>
                    <label className="block text-emerald-950 font-semibold mb-2">Upload Images *</label>
                    <label className="flex items-center justify-center gap-2 px-4 py-6 border-2 border-dashed border-emerald-300 rounded-lg cursor-pointer hover:border-emerald-600 transition-colors">
                      <Upload size={20} className="text-emerald-600" />
                      <span className="text-emerald-600 font-medium">Click to upload</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    <p className="text-xs text-emerald-700/70 mt-2">Multiple images supported</p>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                  >
                    Add Project
                  </button>
                </form>
              </div>
            </div>

            {/* Projects List */}
            <div className="lg:col-span-2">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-emerald-950">
                  Projects ({projects.length})
                </h2>

                {projects.length === 0 ? (
                  <div className="bg-emerald-50 rounded-lg p-8 text-center border border-emerald-200">
                    <p className="text-emerald-700/70">No projects added yet. Create your first project to get started!</p>
                  </div>
                ) : (
                  projects.map(project => (
                    <div key={project.id} className="bg-white rounded-xl shadow-lg border border-emerald-100 overflow-hidden hover:shadow-xl transition-all">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
                        {/* First image */}
                        <div className="relative h-40 md:h-48 rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={project.images[0]}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                          {project.images.length > 1 && (
                            <div className="absolute top-2 right-2 bg-emerald-600 text-white px-2 py-1 rounded text-xs font-semibold">
                              +{project.images.length} images
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="md:col-span-2">
                          <h3 className="text-lg font-bold text-emerald-950 mb-1">{project.title}</h3>
                          <span className="inline-block px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-semibold mb-3">
                            {project.category}
                          </span>
                          <p className="text-emerald-700/70 text-sm mb-4">{project.description}</p>

                          <button
                            onClick={() => deleteProject(project.id)}
                            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-semibold text-sm"
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
