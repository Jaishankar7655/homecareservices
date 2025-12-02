import { useEffect, useState } from 'react'
import { Users, Star, Award, MapPin, Shield, CheckCircle } from 'lucide-react'

const Hero = () => {
  const [counters, setCounters] = useState({
    customers: 0,
    rating: 0,
    experience: 0,
    cities: 0,
  })

  useEffect(() => {
    const animateCounter = (target, setter, duration = 2000) => {
      let start = 0
      const increment = target / (duration / 16)
      const timer = setInterval(() => {
        start += increment
        if (start >= target) {
          setter(target)
          clearInterval(timer)
        } else {
          setter(Math.floor(start))
        }
      }, 16)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(5000, (val) => setCounters((c) => ({ ...c, customers: val })))
            animateCounter(4.8, (val) => setCounters((c) => ({ ...c, rating: val })), 1500)
            animateCounter(10, (val) => setCounters((c) => ({ ...c, experience: val })), 1800)
            animateCounter(25, (val) => setCounters((c) => ({ ...c, cities: val })), 2000)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.3 }
    )

    const heroSection = document.getElementById('home')
    if (heroSection) observer.observe(heroSection)

    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: Users, value: `${counters.customers}+`, label: 'Happy Customers' },
    { icon: Star, value: `${counters.rating}/5`, label: 'Rating' },
    { icon: Award, value: `${counters.experience}+`, label: 'Years Experience' },
    { icon: MapPin, value: `${counters.cities}+`, label: 'Cities' },
  ]

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500 pt-16 lg:pt-20 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6 animate-fadeInUp">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Expert Home Appliance Repair at Your{' '}
              <span className="text-orange-300">Doorstep</span>
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100">
              Fast, Reliable & Affordable Service for All Your Home Appliances
            </p>
            <div className="flex flex-wrap gap-3 text-sm sm:text-base">
              <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                AC
              </span>
              <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                TV
              </span>
              <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                Refrigerator
              </span>
              <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                Washing Machine
              </span>
              <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                Cooler & More
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/20 transition-all"
                >
                  <stat.icon className="w-6 h-6 mb-2 text-orange-300" />
                  <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-blue-100">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                Book Service Now
              </button>
              <a
                href="tel:+919876543210"
                className="bg-white/20 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/30 transition-all text-center"
              >
                Call Now
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-300" />
                <span className="text-sm">100% Genuine Parts</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span className="text-sm">Verified Technicians</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-green-300" />
                <span className="text-sm">90-Day Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-scaleIn">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800"
                alt="Technician at work"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
            {/* Floating Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 rounded-2xl blur-2xl opacity-30 animate-pulse-slow -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

