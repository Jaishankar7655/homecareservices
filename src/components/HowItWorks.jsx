import { Phone, CheckCircle, Users, Award, ArrowRight } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      icon: Phone,
      title: 'Book Your Service',
      description: 'Call, WhatsApp or fill form. Takes 30 seconds',
      methods: 'Phone | WhatsApp | Online',
    },
    {
      number: '2',
      icon: CheckCircle,
      title: 'Get Confirmation',
      description: 'Verified technician assigned instantly',
    },
    {
      number: '3',
      icon: Users,
      title: 'Expert Visits',
      description: 'Certified technician with genuine parts',
    },
    {
      number: '4',
      icon: Award,
      title: 'Pay After Satisfaction',
      description: 'Pay only when 100% satisfied',
    },
  ]

  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            Simple 4-Step Process
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We make appliance repair hassle-free
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, idx) => {
            const IconComponent = step.icon
            const isOdd = idx % 2 === 0
            return (
              <div key={idx} className="relative">
                <div
                  className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 scroll-animate ${
                    isOdd ? 'lg:animate-slideInLeft' : 'lg:animate-slideInRight'
                  }`}
                  style={{ animationDelay: `${idx * 200}ms` }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                        <IconComponent className="w-10 h-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-orange rounded-full flex items-center justify-center text-white font-bold">
                        {step.number}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-primary-navy mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 mb-2">{step.description}</p>
                    {step.methods && (
                      <p className="text-sm text-gray-500">{step.methods}</p>
                    )}
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-primary-orange" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks

