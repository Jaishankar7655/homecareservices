import { MapPin, Rocket } from 'lucide-react'

const Cities = () => {
  const metroCities = [
    'Delhi NCR',
    'Mumbai',
    'Bangalore',
    'Chennai',
    'Hyderabad',
    'Pune',
    'Kolkata',
    'Ahmedabad',
  ]

  const tier2Cities = [
    'Jaipur',
    'Lucknow',
    'Chandigarh',
    'Indore',
    'Bhopal',
    'Nagpur',
    'Kochi',
    'Surat',
    'Vadodara',
    'Ludhiana',
    'Agra',
    'Coimbatore',
  ]

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="cities" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            Serving Across India
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expanding to more cities every month
          </p>
        </div>

        <div className="space-y-8">
          {/* Metro Cities */}
          <div>
            <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-primary-orange" />
              Metro Cities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {metroCities.map((city, idx) => (
                <div
                  key={idx}
                  className="bg-blue-50 rounded-lg p-4 text-center font-semibold text-gray-700 hover:bg-blue-100 transition-colors scroll-animate"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  {city}
                </div>
              ))}
            </div>
          </div>

          {/* Tier 2 Cities */}
          <div>
            <h3 className="text-xl font-bold text-primary-navy mb-4">Tier 2 Cities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {tier2Cities.map((city, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 rounded-lg p-4 text-center font-semibold text-gray-700 hover:bg-gray-100 transition-colors scroll-animate"
                  style={{ animationDelay: `${(idx + metroCities.length) * 50}ms` }}
                >
                  {city}
                </div>
              ))}
            </div>
          </div>

          {/* Coming Soon Section */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-8 text-center scroll-animate">
            <Rocket className="w-12 h-12 text-primary-orange mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-primary-navy mb-2">
              🚀 Don't see your city?
            </h3>
            <p className="text-gray-600 mb-6">
              We're expanding fast! Request service in your city and we'll notify you when we arrive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-orange"
              />
              <button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all"
              >
                Request Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cities

