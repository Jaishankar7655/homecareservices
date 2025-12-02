import { useState } from 'react'
import { X } from 'lucide-react'

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-4 relative">
      <div className="container-custom flex items-center justify-center">
        <p className="text-sm sm:text-base text-center font-medium">
          🎉 Limited Offer: 20% OFF on First Service! Code: FIRST20 | Call: +91-9876543210
        </p>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 p-1 hover:bg-white/20 rounded transition-colors"
          aria-label="Close announcement"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  )
}

export default AnnouncementBar

