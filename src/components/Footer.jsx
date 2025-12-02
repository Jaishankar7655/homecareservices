import {
  Wrench,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react'

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'All Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Careers', href: '#careers' },
    { name: 'Blog', href: '#blog' },
    { name: 'Sitemap', href: '#sitemap' },
  ]

  const footerServices = [
    'AC Repair',
    'TV Repair',
    'Refrigerator',
    'Washing Machine',
    'Microwave',
    'Water Purifier',
    'Cooler Service',
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
    { icon: Youtube, href: '#', name: 'YouTube' },
  ]

  const handleLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer id="footer" className="bg-gray-900 text-gray-300">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Column */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Wrench className="w-8 h-8 text-primary-orange" />
              <span className="text-xl font-bold text-white">HomeCare Services</span>
            </div>
            <p className="text-sm text-gray-400 mb-2 font-semibold">
              Your Trusted Repair Partner
            </p>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              Professional, reliable, and affordable home appliance repair services
              at your doorstep. Serving thousands of satisfied customers across India.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-orange transition-colors"
                    aria-label={social.name}
                  >
                    <IconComponent size={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-gray-400 hover:text-primary-orange transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {footerServices.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => handleLinkClick(e, '#services')}
                    className="text-gray-400 hover:text-primary-orange transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleLinkClick(e, '#services')}
                  className="text-primary-orange hover:text-orange-400 transition-colors text-sm font-semibold"
                >
                  View All →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary-orange flex-shrink-0 mt-0.5" />
                <div>
                  <a
                    href="tel:+919876543210"
                    className="text-gray-400 hover:text-primary-orange transition-colors text-sm"
                  >
                    +91-9876543210
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary-orange flex-shrink-0 mt-0.5" />
                <div>
                  <a
                    href="mailto:info@homecareservices.com"
                    className="text-gray-400 hover:text-primary-orange transition-colors text-sm"
                  >
                    info@homecareservices.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-orange flex-shrink-0 mt-0.5" />
                <div className="text-gray-400 text-sm">
                  Arera colony,
                  <br />
                  Bhopal madhya pradesh 462038,
                  <br />
                
                </div>
              </li>
              <li className="text-gray-400 text-sm">
                <span className="font-semibold">Timings:</span> 24/7 Available
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-sm text-gray-500">
              © 2024 HomeCare Services. All Rights Reserved.
            </div>
            <div className="flex flex-wrap items-center justify-center space-x-4 text-sm">
              <a href="#" className="text-gray-500 hover:text-primary-orange transition-colors">
                Privacy Policy
              </a>
              <span className="text-gray-700">|</span>
              <a href="#" className="text-gray-500 hover:text-primary-orange transition-colors">
                Terms
              </a>
              <span className="text-gray-700">|</span>
              <a href="#" className="text-gray-500 hover:text-primary-orange transition-colors">
                Refund Policy
              </a>
            </div>
            <div className="text-sm text-gray-500">
              Made with ❤ in India
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

