import { useState, useEffect } from 'react'

function App() {
  const [isVisible, setIsVisible] = useState({})
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', city: '', state: '', role: 'DJ', verified: false })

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

  const djs = [
    { name: "DJ Shadow", city: "San Francisco", state: "CA", genre: "Experimental DnB" },
    { name: "Ed Rush", city: "Los Angeles", state: "CA", genre: "Neurofunk" },
    { name: "R Protocol", city: "Denver", state: "CO", genre: "Liquid" },
    { name: "Mise", city: "Portland", state: "OR", genre: "Jump Up" },
    { name: "K一元", city: "Seattle", state: "WA", genre: "Deep DnB" },
    { name: "Tremor", city: "Austin", state: "TX", genre: "Techstep" },
    { name: "Bram", city: "Chicago", state: "IL", genre: "Liquid" },
    { name: "NHP", city: "Boston", state: "MA", genre: "Neurofunk" },
  ]

  const cities = [...new Set(djs.map(d => d.city))].sort()

  return (
    <div className="min-h-screen bg-background font-body text-text">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <div className="text-2xl font-heading font-bold text-primary">usdnbdj.com</div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#djs" className="hover:text-primary transition-colors cursor-pointer text-white">DJs</a>
            <a href="#register" className="hover:text-primary transition-colors cursor-pointer text-white">Register</a>
            <a href="#merch" className="bg-cta text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition-colors cursor-pointer">Free Merch</a>
          </div>
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 px-4 bg-gradient-to-b from-slate-900 via-slate-800 to-background">
        <div className="max-w-6xl mx-auto text-center">
          <div className={`transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight text-white">
              US <span className="text-primary">Drum & Bass</span> Collective
            </h1>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Connecting DJs, promoters, and enthusiasts across the United States. 
              Building the bass music community one beat at a time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#register" className="bg-cta text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-all cursor-pointer hover:scale-105">
                Join the Collective
              </a>
              <a href="#djs" className="border-2 border-primary text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary hover:text-white transition-all cursor-pointer">
                Browse DJs
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="stats" className="py-12 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "150+", label: "Registered DJs" },
              { value: "45", label: "Cities" },
              { value: "12", label: "Promoters" },
              { value: "FREE", label: "Merch for Verified" },
            ].map((stat, index) => (
              <div key={index} className={`text-center p-6 rounded-xl bg-slate-800 shadow-lg hover:shadow-xl transition-all cursor-pointer hover:-translate-y-1 ${isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="text-4xl font-heading font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="djs" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4 text-white">US DnB DJ Directory</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Discover talented drum & bass DJs across the United States</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {cities.map((city, index) => (
              <button key={index} className="px-4 py-2 rounded-full bg-slate-800 text-slate-300 hover:bg-primary hover:text-white transition-all cursor-pointer text-sm">
                {city}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {djs.map((dj, index) => (
              <div key={index} className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all cursor-pointer hover:-translate-y-2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {dj.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-white">{dj.name}</h3>
                    <p className="text-slate-400 text-sm">{dj.city}, {dj.state}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm">{dj.genre}</span>
                  <button className="text-primary hover:text-white transition-colors cursor-pointer text-sm">View Profile →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="merch" className="py-20 px-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <span className="px-4 py-2 rounded-full bg-cta text-white text-sm font-semibold">FREE MERCH</span>
          </div>
          <h2 className="font-heading text-4xl font-bold mb-4 text-white">Get Your Free Bass Merch</h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto">
            Verified DJs, promoters, partners, and advocates receive a FREE usdnbdj.com t-shirt or hat! 
            Simply register below and certify your status to claim your merch.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="p-6 rounded-2xl bg-slate-800 border-2 border-dashed border-slate-600 hover:border-primary transition-all">
              <div className="text-6xl mb-4">👕</div>
              <h3 className="text-xl font-semibold text-white mb-2">usdnbdj.com T-Shirt</h3>
              <p className="text-slate-400 text-sm">Premium cotton, bass-heavy design</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-800 border-2 border-dashed border-slate-600 hover:border-primary transition-all">
              <div className="text-6xl mb-4">🧢</div>
              <h3 className="text-xl font-semibold text-white mb-2">usdnbdj.com Hat</h3>
              <p className="text-slate-400 text-sm">Snapback with embroidered logo</p>
            </div>
          </div>
        </div>
      </section>

      <section id="register" className="py-20 px-4 bg-slate-900">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-bold mb-4 text-white">Register with usdnbdj.com</h2>
            <p className="text-slate-400">Join the collective. Get verified. Get free merch.</p>
          </div>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2 text-sm font-medium">Name / DJ Name *</label>
                <input
                  type="text"
                  placeholder="Your name or stage name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-white placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2 text-sm font-medium">Email *</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-white placeholder-slate-500"
                />
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2 text-sm font-medium">City *</label>
                <input
                  type="text"
                  placeholder="e.g. Los Angeles"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-white placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2 text-sm font-medium">State *</label>
                <input
                  type="text"
                  placeholder="e.g. CA"
                  value={formData.state}
                  onChange={(e) => setFormData({...formData, state: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-white placeholder-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-white mb-2 text-sm font-medium">I am a...</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-white"
              >
                <option value="DJ">DJ</option>
                <option value="Promoter">Promoter</option>
                <option value="Partner">Partner</option>
                <option value="Advocate">Advocate</option>
                <option value="Fan">Fan</option>
              </select>
            </div>

            <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.verified}
                  onChange={(e) => setFormData({...formData, verified: e.target.checked})}
                  className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-primary focus:ring-primary"
                />
                <span className="text-white">
                  I certify that I am a <span className="text-primary font-semibold">{formData.role}</span> in the US drum & bass community
                </span>
              </label>
            </div>

            <button type="submit" className="w-full bg-cta text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-all cursor-pointer hover:scale-[1.02]">
              {formData.verified ? 'Register & Claim Free Merch!' : 'Register (Verify to Get Free Merch)'}
            </button>
            
            {formData.verified && (
              <p className="text-center text-green-400 text-sm">
                ✓ You're verified! After registration, we'll contact you about your free t-shirt or hat.
              </p>
            )}
          </form>
        </div>
      </section>

      <section id="about" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "For DJs", desc: "Get listed in our directory, connect with promoters, and grow your fanbase.", icon: "🎧" },
              { title: "For Promoters", desc: "Find DJs for your events, build partnerships, and strengthen the scene.", icon: "🎉" },
              { title: "For Advocates", desc: "Support the US DnB community, organize events, and spread the bass.", icon: "🔥" },
            ].map((item, index) => (
              <div key={index} className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-primary transition-all cursor-pointer">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-heading text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 bg-slate-900 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xl font-heading font-bold text-primary">usdnbdj.com</div>
          <p className="text-slate-500 text-sm">© 2026 US Drum & Bass DJ Collective. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
