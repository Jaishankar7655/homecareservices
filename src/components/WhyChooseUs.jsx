import {
  Shield,
  Receipt,
  Award,
  Clock,
  Package,
  Headphones,
  Home,
  FileText,
  CreditCard,
  Heart,
  Wrench,
} from 'lucide-react'

const WhyChooseUs = () => {
  const features = [
    { icon: Shield, title: 'Verified Technicians', desc: 'All technicians are background verified and certified' },
    { icon: Receipt, title: 'Transparent Pricing', desc: 'No hidden charges, upfront pricing before service' },
    { icon: Award, title: '90-Day Warranty', desc: 'Comprehensive warranty on all repairs and parts' },
    { icon: Clock, title: 'Same-Day Service', desc: 'Quick response, same-day service available' },
    { icon: Package, title: 'Genuine Parts', desc: '100% authentic parts from authorized dealers' },
    { icon: Headphones, title: '24/7 Support', desc: 'Round-the-clock customer support available' },
    { icon: Home, title: 'Doorstep Service', desc: 'We come to you, no need to visit service center' },
    { icon: Shield, title: 'Insured Service', desc: 'Fully insured services for your peace of mind' },
    { icon: FileText, title: 'Digital Invoice', desc: 'Instant digital invoices for all services' },
    { icon: CreditCard, title: 'Multiple Payments', desc: 'Pay via cash, card, UPI, or online' },
    { icon: Heart, title: 'Customer Satisfaction', desc: '98% customer satisfaction rate' },
    { icon: Wrench, title: 'Professional Tools', desc: 'Latest tools and equipment for best results' },
  ]

  return (
    <section id="why-us" className="section-padding bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            Why 5000+ Customers Trust Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We don't just repair, we care
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon
            return (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 scroll-animate"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-primary-navy mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs

