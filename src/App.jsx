import { useState, useEffect } from 'react'

function App() {
  const [isVisible, setIsVisible] = useState({})
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = document.querySelectorAll('section')
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.8) {
          setIsVisible(prev => ({ ...prev, [section.id]: true }))
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const testimonials = [
    { name: "Sarah Johnson", role: "CEO, TechCorp", text: "This platform transformed our business completely.", avatar: "SJ", rating: 5 },
    { name: "Michael Chen", role: "Founder, StartupX", text: "Incredible results within the first month.", avatar: "MC", rating: 5 },
    { name: "Emily Davis", role: "Director, MarketingPro", text: "The best investment we've made.", avatar: "ED", rating: 5 },
  ]

  const clients = ["Acme Corp", "TechStart", "GlobalInc", "FutureLabs", "InnovateCo"]

  const stats = [
    { value: "500+", label: "Clients Served" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Support" },
    { value: "10+", label: "Years Experience" },
  ]

  return (
    <div className="min-h-screen bg-background font-body text-text">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <div className="text-2xl font-heading font-bold text-primary">usdnbdj.com</div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#features" className="hover:text-primary transition-colors cursor-pointer">Features</a>
            <a href="#testimonials" className="hover:text-primary transition-colors cursor-pointer">Testimonials</a>
            <a href="#contact" className="bg-cta text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition-colors cursor-pointer">Get Started</a>
          </div>
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className={`transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your Business with
              <span className="text-primary"> Modern Solutions</span>
            </h1>
            <p className="text-xl text-text/80 mb-10 max-w-2xl mx-auto">
              We deliver exceptional results that help your business grow. Join hundreds of satisfied clients who have transformed their operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="bg-cta text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-all cursor-pointer hover:scale-105">
                Start Your Journey
              </a>
              <a href="#features" className="border-2 border-primary text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary hover:text-white transition-all cursor-pointer">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="clients" className="py-12 bg-white/50">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center text-text/60 mb-8 font-medium">Trusted by leading companies</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {clients.map((client, index) => (
              <div key={index} className="text-xl font-heading font-bold text-text/40 hover:text-primary transition-colors cursor-pointer">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="stats" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className={`text-center p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all cursor-pointer hover:-translate-y-1 ${isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="text-4xl font-heading font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-text/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-text/70 max-w-xl mx-auto">We provide everything you need to succeed in today's competitive market.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Easy to Use", desc: "Intuitive interface that anyone can use without training." },
              { title: "Secure", desc: "Enterprise-grade security to protect your data." },
              { title: "Scalable", desc: "Grows with your business from startup to enterprise." },
            ].map((feature, index) => (
              <div key={index} className="p-8 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all cursor-pointer hover:-translate-y-2 border border-gray-100">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-text/70">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-text/70 max-w-xl mx-auto">Don't just take our word for it. Here's what our clients have to say.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all cursor-pointer">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.81l-2588 1..8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-text/80 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-text/60 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-text/70 mb-8 max-w-xl mx-auto">Join hundreds of satisfied clients and transform your business today.</p>
          <form className="max-w-md mx-auto space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 py-4 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
            <button type="submit" className="w-full bg-cta text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-all cursor-pointer hover:scale-[1.02]">
              Get Started Free
            </button>
          </form>
        </div>
      </section>

      <footer className="py-8 px-4 bg-white/80 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xl font-heading font-bold text-primary">usdnbdj.com</div>
          <p className="text-text/60 text-sm">© 2026 usdnbdj.com. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
