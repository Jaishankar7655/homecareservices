import { Check, Award } from 'lucide-react'

const Pricing = () => {
  const plans = [
    {
      name: 'Free Inspection',
      price: '₹0 - ₹199',
      description: 'Free inspection for most services',
      features: [
        'Free diagnosis',
        'Transparent quote',
        'No obligation',
        'Instant booking',
      ],
      popular: false,
      buttonText: 'Book Free Inspection',
      buttonColor: 'from-gray-500 to-gray-600',
    },
    {
      name: 'Standard Repair',
      price: 'From ₹299',
      description: 'Labour + Parts',
      features: [
        'Expert technician',
        'Genuine parts',
        '30-day warranty',
        'Same-day service',
        'Digital invoice',
      ],
      popular: true,
      buttonText: 'Book Now',
      buttonColor: 'from-orange-500 to-red-500',
    },
    {
      name: 'AMC Plan',
      price: '₹1999/year',
      description: 'Best Value',
      features: [
        '4 services per year',
        'Priority booking',
        '90-day warranty',
        'Free inspections',
        'Discount on parts',
        'Annual maintenance',
      ],
      popular: false,
      bestValue: true,
      buttonText: 'Subscribe Now',
      buttonColor: 'from-green-500 to-emerald-600',
    },
  ]

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="pricing" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            Transparent & Affordable Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            No hidden charges, pay only for what you need
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 scroll-animate ${
                plan.popular ? 'border-4 border-orange-500' : plan.bestValue ? 'border-4 border-green-500' : 'border-2 border-gray-200'
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Popular
                </div>
              )}
              {plan.bestValue && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Best Value
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-primary-navy mb-2">
                  {plan.name}
                </h3>
                <div className="text-4xl font-bold text-primary-orange mb-2">
                  {plan.price}
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`w-full bg-gradient-to-r ${plan.buttonColor} text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all transform hover:scale-105`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing

