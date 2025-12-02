import { useState, useEffect } from 'react'
import { Star, MapPin, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: 'Rahul Sharma',
      location: 'Delhi',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      rating: 5,
      review: 'Excellent service! Technician arrived on time and fixed my AC within an hour. Very professional and used genuine parts. Highly recommended!',
      service: 'AC Repair',
      verified: true,
    },
    {
      name: 'Priya Patel',
      location: 'Mumbai',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      rating: 5,
      review: 'My refrigerator was making strange noises. HomeCare Services sent an expert who diagnosed and fixed the issue quickly. Great pricing and warranty included!',
      service: 'Refrigerator Repair',
      verified: true,
    },
    {
      name: 'Amit Kumar',
      location: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      rating: 5,
      review: 'Washing machine stopped working suddenly. Called HomeCare and they fixed it the same day. Transparent pricing, no hidden charges. Will definitely use again!',
      service: 'Washing Machine',
      verified: true,
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            5000+ happy customers can't be wrong
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Carousel */}
          <div className="relative overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, idx) => (
                <div
                  key={idx}
                  className="min-w-full px-4"
                >
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-lg">
                    <div className="flex items-start space-x-4 mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-xl font-bold text-primary-navy">
                            {testimonial.name}
                          </h3>
                          {testimonial.verified && (
                            <span className="flex items-center space-x-1 text-green-600 text-sm">
                              <CheckCircle size={16} />
                              <span>Verified</span>
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600 mb-2">
                          <MapPin size={14} />
                          <span className="text-sm">{testimonial.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star
                              key={i}
                              size={18}
                              className="fill-yellow-400 text-yellow-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      "{testimonial.review}"
                    </p>
                    <div className="text-sm text-primary-orange font-semibold">
                      Service: {testimonial.service}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} className="text-primary-navy" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} className="text-primary-navy" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentIndex
                    ? 'bg-primary-orange w-8'
                    : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Google Rating */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-white rounded-lg px-6 py-4 shadow-lg">
            <span className="text-gray-700 font-semibold">Google Rating:</span>
            <div className="flex items-center space-x-1">
              <Star size={20} className="fill-yellow-400 text-yellow-400" />
              <span className="text-2xl font-bold text-primary-navy">4.8/5</span>
            </div>
            <span className="text-gray-600">from 1200+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

