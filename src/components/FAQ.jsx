import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'What areas do you cover?',
      answer: 'We currently serve 25+ cities across India including Delhi NCR, Mumbai, Bangalore, Chennai, Hyderabad, Pune, and many more. We are expanding rapidly to cover more cities. Check our Cities section for the complete list.',
    },
    {
      question: 'Are your technicians verified?',
      answer: 'Yes, all our technicians undergo thorough background verification and are certified professionals. They have years of experience and are trained to handle all types of appliance repairs safely and efficiently.',
    },
    {
      question: 'Do you provide warranty?',
      answer: 'Yes, we provide a 90-day warranty on all repairs and parts. If the same issue occurs within the warranty period, we will fix it free of charge. Our AMC plans offer extended warranty benefits.',
    },
    {
      question: 'How do I book a service?',
      answer: 'You can book a service in three easy ways: 1) Call us at +91-9876543210, 2) WhatsApp us on the same number, or 3) Fill out the contact form on our website. Our team will confirm your booking within minutes.',
    },
    {
      question: 'How quickly can you come?',
      answer: 'We offer same-day service in most cases. For urgent repairs, we can send a technician within 2-4 hours. Standard bookings are typically scheduled within 24 hours. AMC plan customers get priority booking.',
    },
    {
      question: 'What are your charges?',
      answer: 'Our pricing is transparent and upfront. Inspection starts from ₹199 (free for most services). Repair charges start from ₹299 depending on the service type. We provide a clear quote before starting any work - no hidden charges. Check our Pricing section for detailed information.',
    },
    {
      question: 'Do you use genuine parts?',
      answer: 'Absolutely! We use 100% genuine parts from authorized dealers only. All parts come with manufacturer warranty. We never compromise on quality and always prefer genuine parts over cheaper alternatives.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major payment methods including cash, debit/credit cards, UPI, net banking, and digital wallets. You can pay after the service is completed to your satisfaction. We provide instant digital invoices.',
    },
    {
      question: 'When do I pay?',
      answer: 'You pay only after the service is completed to your satisfaction. Our technicians will show you the working appliance before requesting payment. We believe in "Pay After Satisfaction" policy.',
    },
    {
      question: 'What if I\'m not satisfied with the service?',
      answer: 'Customer satisfaction is our top priority. If you\'re not satisfied, please call us immediately and we will send another technician to resolve the issue at no extra cost. Your satisfaction is guaranteed or your money back.',
    },
    {
      question: 'Do you provide same-day service?',
      answer: 'Yes, we provide same-day service in most cities and areas. For urgent repairs, we can arrange a technician within 2-4 hours. Just mention your urgency when booking and we will prioritize your request.',
    },
    {
      question: 'Can I track my service request?',
      answer: 'Yes, once you book a service, you will receive SMS and email updates with technician details, ETA, and tracking link. You can also call our 24/7 support line to check the status of your service request.',
    },
  ]

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Got questions? We've got answers
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-lg mb-4 overflow-hidden scroll-animate"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors text-left"
              >
                <span className="font-semibold text-primary-navy pr-4">
                  {faq.question}
                </span>
                {openIndex === idx ? (
                  <Minus className="w-5 h-5 text-primary-orange flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-primary-orange flex-shrink-0" />
                )}
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === idx ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 py-4 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ

