import { useState } from 'react'
import { X } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
      title: 'Technician at Work',
    },
    {
      url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600',
      title: 'AC Repair Service',
    },
    {
      url: 'https://www.mobilheating.ca/wp-content/uploads/2025/01/dw-1-furnace-service.jpeg',
      title: 'Expert Service',
    },
    {
      url: 'https://images.unsplash.com/photo-1504253163759-c23fccaebb55?w=600',
      title: 'Professional Repair',
    },
    {
      url: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600',
      title: 'Before & After',
    },
    {
      url: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600',
      title: 'Quality Work',
    },
    {
      url: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600',
      title: 'Appliance Repair',
    },
    {
      url: 'https://img.freepik.com/premium-photo/engineer-installing-light-bulb-electrician-fixing-electricity-change-skilled-expert-professional-repair-adult-ceiling-led-electric-working-renovation-expert-work-diy-ladder-expertise-smiling-support_717737-22282.jpg',
      title: 'Happy Customer',
    },
  ]

  return (
    <>
      <section id="gallery" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
              Our Work Speaks
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Before & After transformations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image, idx) => (
              <div
                key={idx}
                className="relative group cursor-pointer overflow-hidden rounded-lg scroll-animate"
                style={{ animationDelay: `${idx * 100}ms` }}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-semibold text-center px-2">
                    {image.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default Gallery

