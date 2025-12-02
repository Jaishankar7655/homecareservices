import { useState, useEffect } from 'react'
import { MessageCircle, Phone, ChevronUp } from 'lucide-react'

const FloatingButtons = () => {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end space-y-3">
      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-900 text-white rounded-full shadow-xl hover:bg-gray-800 transition-all flex items-center justify-center group animate-fadeInUp"
          aria-label="Back to top"
        >
          <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      )}

      {/* Call Button */}
      <a
        href="tel:+919876543210"
        className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-500 text-white rounded-full shadow-xl hover:bg-blue-600 transition-all flex items-center justify-center group hover:scale-110"
        aria-label="Call Now"
        title="Call Now"
      >
        <Phone size={24} className="group-hover:scale-110 transition-transform" />
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919131705898?text=hello i just want to book a service from your company"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 sm:w-16 sm:h-16 bg-green-500 text-white rounded-full shadow-xl hover:bg-green-600 transition-all flex items-center justify-center group hover:scale-110 animate-pulse-slow relative"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></span>
      </a>
    </div>
  )
}

export default FloatingButtons

