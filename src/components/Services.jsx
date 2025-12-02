import { Snowflake, Tv, Package, Wind, Zap } from 'lucide-react'

const Services = () => {
  const services = [
    {
      name: 'AC Repair & Service',
      image: 'https://www.airconditioning-cleaning.com/wp-content/uploads/2022/05/iStock-1351102754-scaled.jpg',
      icon: Snowflake,
      price: 'From ₹299',
      description: 'Split, Window, Cassette',
    },
    {
      name: 'TV Repair',
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
      icon: Tv,
      price: 'From ₹299',
      description: 'LED, LCD, Smart TV',
    },
    {
      name: 'Refrigerator Repair',
      image: 'https://www.swappliancerepair.com/wp-content/uploads/2022/02/Fridge-Repair-_1666788403.jpg',
      icon: Package,
      price: 'From ₹349',
      description: 'All Types & Brands',
    },
    {
      name: 'Washing Machine',
      image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800',
      icon: Package,
      price: 'From ₹349',
      description: 'Front Load, Top Load',
    },
    {
      name: 'Microwave Repair',
      image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=800',
      icon: Package,
      price: 'From ₹399',
      description: 'Quick & Reliable',
    },
    {
      name: 'Water Purifier/RO',
      image: 'https://urbandoorstep.in/wp-content/uploads/2021/03/water-purifier-repair-services-1280x850.jpg',
      icon: Package,
      price: 'From ₹249',
      description: 'Installation & Service',
    },
    {
      name: 'Cooler & Fan Service',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      icon: Wind,
      price: 'From ₹199',
      description: 'Summer Ready',
    },
    {
      name: 'Motor Repair',
      image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800',
      icon: Zap,
      price: 'From ₹399',
      description: 'Expert Service',
    },
  ]

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            Our Expert Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional repair for all your home appliances
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const IconComponent = service.icon
            return (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 scroll-animate"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-primary-orange text-white p-2 rounded-lg">
                    <IconComponent size={24} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary-navy mb-2">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-3">{service.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-primary-orange">
                      {service.price}
                    </span>
                  </div>
                  <button
                    onClick={scrollToContact}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services

