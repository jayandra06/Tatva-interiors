'use client'

import { useState } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import Image from 'next/image'

const projects = [
  {
    id: 1,
    title: 'Modern Luxury Living Room',
    category: 'Living Room',
    description: 'A stunning modern living room featuring luxurious finishes and contemporary design elements. This space showcases premium furnishings and sophisticated color schemes.',
    images: [
      '/luxury-interior-design-modern-living-room.jpg',
      '/luxury-penthouse-interior-design-modern.jpg'
    ]
  },
  {
    id: 2,
    title: 'Penthouse Design',
    category: 'Full Interior',
    description: 'Complete penthouse redesign combining elegance with functionality. Features custom cabinetry, premium lighting, and exclusive interior solutions.',
    images: [
      '/luxury-penthouse-interior-design-modern.jpg',
      '/luxury-interior-design-modern-living-room.jpg'
    ]
  },
  {
    id: 3,
    title: 'Corporate Office Space',
    category: 'Commercial',
    description: 'Modern corporate office designed for productivity and style. Includes collaborative spaces, executive areas, and cutting-edge design aesthetics.',
    images: [
      '/modern-office-interior-design-corporate.jpg',
      '/creative-agency-office-design-modern.jpg'
    ]
  },
  {
    id: 4,
    title: 'Hotel Lobby Design',
    category: 'Hospitality',
    description: 'Luxurious hotel lobby with grand design and welcoming atmosphere. Features premium materials and sophisticated lighting design.',
    images: [
      '/luxury-hotel-lobby-interior-design.jpg',
      '/luxury-interior-design-modern-living-room.jpg'
    ]
  },
  {
    id: 5,
    title: 'Minimalist Apartment',
    category: 'Residential',
    description: 'Clean, modern minimalist apartment design maximizing space and functionality. Perfect example of less is more philosophy.',
    images: [
      '/minimalist-apartment-interior-design-clean.jpg',
      '/modern-office-interior-design-corporate.jpg'
    ]
  },
  {
    id: 6,
    title: 'Fine Dining Restaurant',
    category: 'Commercial',
    description: 'Upscale restaurant interior with fine dining ambiance. Expertly designed to enhance the culinary experience.',
    images: [
      '/luxury-restaurant-interior-design-dining.jpg',
      '/luxury-hotel-lobby-interior-design.jpg'
    ]
  }
]

interface LightboxState {
  isOpen: boolean
  projectId: number | null
  imageIndex: number
}

export default function PortfolioPage() {
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    projectId: null,
    imageIndex: 0
  })

  const openLightbox = (projectId: number, imageIndex: number) => {
    setLightbox({ isOpen: true, projectId, imageIndex })
  }

  const closeLightbox = () => {
    setLightbox({ isOpen: false, projectId: null, imageIndex: 0 })
  }

  const nextImage = () => {
    if (lightbox.projectId !== null) {
      const project = projects.find(p => p.id === lightbox.projectId)
      if (project) {
        const nextIndex = (lightbox.imageIndex + 1) % project.images.length
        setLightbox(prev => ({ ...prev, imageIndex: nextIndex }))
      }
    }
  }

  const prevImage = () => {
    if (lightbox.projectId !== null) {
      const project = projects.find(p => p.id === lightbox.projectId)
      if (project) {
        const prevIndex = (lightbox.imageIndex - 1 + project.images.length) % project.images.length
        setLightbox(prev => ({ ...prev, imageIndex: prevIndex }))
      }
    }
  }

  const currentProject = lightbox.projectId ? projects.find(p => p.id === lightbox.projectId) : null
  const currentImage = currentProject ? currentProject.images[lightbox.imageIndex] : null

  return (
    <main>
      <Navigation />
      
      <section className="min-h-screen pt-32 pb-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-emerald-950 mb-4">Our Portfolio</h1>
            <p className="text-xl text-emerald-700/70 max-w-2xl mx-auto">
              Explore our complete collection of award-winning interior design projects
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                {/* Main Image */}
                <div className="relative h-64 overflow-hidden group">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <button
                    onClick={() => openLightbox(project.id, 0)}
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all"
                  >
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={40} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
                      {project.category}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-emerald-950 mb-2">{project.title}</h2>
                  <p className="text-emerald-700/70 mb-6">{project.description}</p>

                  <button
                    onClick={() => openLightbox(project.id, 0)}
                    className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    View Gallery ({project.images.length} images)
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox.isOpen && currentProject && currentImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={28} className="text-black" />
          </button>

          {/* Image Container */}
          <div className="relative w-full h-full max-w-4xl max-h-96 md:max-h-screen flex items-center justify-center">
            <Image
              src={currentImage}
              alt={`${currentProject.title} - Image ${lightbox.imageIndex + 1}`}
              fill
              className="object-contain"
            />

            {/* Previous Button */}
            {currentProject.images.length > 1 && (
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full transition-colors"
              >
                <ChevronLeft size={28} className="text-black" />
              </button>
            )}

            {/* Next Button */}
            {currentProject.images.length > 1 && (
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full transition-colors"
              >
                <ChevronRight size={28} className="text-black" />
              </button>
            )}
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/80 px-4 py-2 rounded-full text-sm font-semibold text-black">
            {lightbox.imageIndex + 1} / {currentProject.images.length}
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
