import { useEffect } from 'react'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import WhyChooseUs from './components/WhyChooseUs'
import Cities from './components/Cities'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

function App() {
  useEffect(() => {
    // Scroll animations using IntersectionObserver
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated')
          // Stop observing once animated
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    // Function to observe elements
    const observeElements = () => {
      const animateElements = document.querySelectorAll('.scroll-animate:not(.animated)')
      animateElements.forEach((element) => {
        observer.observe(element)
      })
    }

    // Initial observation
    observeElements()

    // Re-observe after a short delay to catch dynamically rendered elements
    const timeoutId = setTimeout(observeElements, 500)

    // Active navigation highlighting on scroll
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      const navLinks = document.querySelectorAll('nav a[href^="#"]')

      let current = ''
      sections.forEach((section) => {
        const sectionTop = section.offsetTop
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id')
        }
      })

      navLinks.forEach((link) => {
        const href = link.getAttribute('href')
        if (href === `#${current}`) {
          link.classList.add('text-primary-orange')
          link.classList.remove('text-gray-700', 'text-white')
        } else {
          link.classList.remove('text-primary-orange')
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial call

    return () => {
      clearTimeout(timeoutId)
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="App">
      
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <Cities />
      <Pricing />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App

