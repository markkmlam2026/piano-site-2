import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Music, MapPin, Mail, Phone, Clock, Instagram, Facebook } from 'lucide-react';

const OriginStudio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Curriculum', href: '#curriculum' },
    { name: 'The Studio', href: '#studio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-stone-200">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-serif tracking-widest uppercase font-bold text-stone-900 z-50">
            Origin<span className="text-amber-600">.</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-12 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="text-xs uppercase tracking-widest hover:text-amber-600 transition-colors duration-300 font-medium"
              >
                {link.name}
              </a>
            ))}
            <button className="border border-stone-800 px-6 py-2 text-xs uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-all duration-300">
              Book Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden z-50 text-stone-900 focus:outline-none">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Overlay */}
        <div className={`fixed inset-0 bg-white z-40 transform transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden flex flex-col justify-center items-center space-y-8`}>
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              onClick={toggleMenu}
              className="text-2xl font-serif text-stone-900 hover:text-amber-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552422535-c45813c61732?q=80&w=2070&auto=format&fit=crop" 
            alt="Abstract Piano Keys" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/30"></div>
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] mb-6 opacity-90 animate-fade-in-up">
            Hong Kong
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light mb-8 tracking-wide leading-tight animate-fade-in-up delay-100">
            Return to the <br/>
            <span className="italic">Source</span> of Sound
          </h1>
          <div className="h-px w-24 bg-white/50 mx-auto mb-8 animate-fade-in-up delay-200"></div>
          <p className="text-lg md:text-xl font-light tracking-wide opacity-90 mb-12 max-w-2xl mx-auto animate-fade-in-up delay-300">
            Professional piano instruction rooted in classical tradition, refined for the modern artist.
          </p>
          <a 
            href="#contact" 
            className="inline-block border border-white px-10 py-4 text-xs uppercase tracking-widest hover:bg-white hover:text-stone-900 transition-all duration-300 animate-fade-in-up delay-400"
          >
            Start Your Journey
          </a>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-70">
          <ChevronRight className="transform rotate-90 text-white w-6 h-6" />
        </div>
      </header>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-24 md:py-32 bg-stone-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-amber-600/30"></div>
                <img 
                  src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop" 
                  alt="Pianist Hands" 
                  className="w-full h-auto object-cover grayscale shadow-xl"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-amber-600/30"></div>
              </div>
            </div>
            <div className="md:w-1/2 space-y-8">
              <h2 className="text-4xl font-serif text-stone-900">The Origin Philosophy</h2>
              <p className="text-stone-600 leading-relaxed font-light text-lg">
                At Origin, we believe that true musical expression begins with a strong foundation. Located in the heart of Hong Kong, our studio is a sanctuary for those who wish to explore the depth of the piano repertoire.
              </p>
              <p className="text-stone-600 leading-relaxed font-light text-lg">
                We strip away the unnecessary, focusing on technique, tone production, and emotional intent. Whether you are preparing for conservatory entrance or rediscovering a lost passion, Origin provides the professional guidance you need.
              </p>
              <div className="flex items-center space-x-4 pt-4">
                <div className="h-px w-12 bg-amber-600"></div>
                <span className="text-sm uppercase tracking-widest text-stone-500">Established 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum / Services */}
      <section id="curriculum" className="py-24 bg-stone-900 text-stone-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Curriculum</h2>
            <div className="h-px w-16 bg-amber-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Classical Performance",
                desc: "Rigorous training in repertoire from Baroque to Contemporary periods. Focus on interpretation, styling, and stage presence.",
                icon: <Music className="w-8 h-8 text-amber-600" />
              },
              {
                title: "ABRSM & Trinity Prep",
                desc: "Specialized coaching for graded exams and diplomas (ATCL/LTCL). Comprehensive aural training and theory support tailored to HK standards.",
                icon: <div className="text-2xl font-serif text-amber-600">8</div>
              },
              {
                title: "Adult Enrichment",
                desc: "Flexible, high-level instruction for adult learners. Custom curriculum design that respects your time and musical goals.",
                icon: <div className="w-8 h-8 rounded-full border border-amber-600 flex items-center justify-center text-amber-600 text-xs">A</div>
              }
            ].map((item, idx) => (
              <div key={idx} className="group p-8 border border-stone-800 hover:border-amber-600/50 transition-colors duration-500">
                <div className="mb-6 opacity-80 group-hover:scale-110 transition-transform duration-500 origin-left">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif mb-4 text-stone-100">{item.title}</h3>
                <p className="text-stone-400 font-light leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Studio Space */}
      <section id="studio" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row-reverse gap-16 items-center">
             <div className="md:w-1/2 grid grid-cols-2 gap-4">
               <img 
                 src="https://images.unsplash.com/photo-1571974599782-87624638275e?q=80&w=2069&auto=format&fit=crop" 
                 alt="Grand Piano" 
                 className="w-full h-64 object-cover"
               />
               <img 
                 src="https://images.unsplash.com/photo-1470019693664-1d202d2c0907?q=80&w=2070&auto=format&fit=crop" 
                 alt="Sheet Music" 
                 className="w-full h-64 object-cover translate-y-8"
               />
            </div>
            <div className="md:w-1/2 space-y-8">
              <h2 className="text-4xl font-serif text-stone-900">The Studio</h2>
              <p className="text-stone-600 leading-relaxed font-light text-lg">
                Our studio is designed to be a blank canvas for sound. Acoustically treated and minimalist in design, it allows for zero distractions.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center text-stone-700 font-light">
                  <span className="w-2 h-2 bg-amber-600 mr-4 rounded-full"></span>
                  Grand Piano (Yamaha C3X)
                </li>
                <li className="flex items-center text-stone-700 font-light">
                  <span className="w-2 h-2 bg-amber-600 mr-4 rounded-full"></span>
                  Professional Recording Capabilities
                </li>
                <li className="flex items-center text-stone-700 font-light">
                  <span className="w-2 h-2 bg-amber-600 mr-4 rounded-full"></span>
                  Soundproof Practice Environment
                </li>
                 <li className="flex items-center text-stone-700 font-light">
                  <span className="w-2 h-2 bg-amber-600 mr-4 rounded-full"></span>
                  Lounge area for parents & students
                </li>
              </ul>
              <button className="mt-8 text-xs uppercase tracking-widest border-b border-stone-900 pb-1 hover:text-amber-600 hover:border-amber-600 transition-colors">
                View Gallery
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-stone-50">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-white shadow-2xl p-8 md:p-16 flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2 space-y-8">
              <div>
                <h2 className="text-3xl font-serif mb-2">Begin at Origin</h2>
                <p className="text-stone-500 font-light">Book a consultation or trial lesson.</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-amber-600 mt-1 mr-4" />
                  <div>
                    <p className="font-medium text-stone-900">Origin Studio</p>
                    <p className="text-stone-500 font-light text-sm">188 Connaught Road West<br/>Hong Kong</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-amber-600 mr-4" />
                  <p className="text-stone-500 font-light text-sm">contact@originpiano.hk</p>
                </div>
                
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-amber-600 mr-4" />
                  <p className="text-stone-500 font-light text-sm">+852 9123 4567</p>
                </div>

                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-amber-600 mr-4" />
                  <p className="text-stone-500 font-light text-sm">Mon - Sun: 10am - 9pm</p>
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <a href="#" className="p-2 bg-stone-100 rounded-full hover:bg-amber-600 hover:text-white transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="p-2 bg-stone-100 rounded-full hover:bg-amber-600 hover:text-white transition-colors">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            <div className="md:w-1/2">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Name</label>
                  <input type="text" className="w-full border-b border-stone-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Email</label>
                  <input type="email" className="w-full border-b border-stone-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Interest</label>
                  <select className="w-full border-b border-stone-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent transition-colors text-stone-600">
                    <option>Trial Lesson</option>
                    <option>Regular Course</option>
                    <option>Exam Preparation</option>
                    <option>Studio Rental</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Message</label>
                  <textarea rows="3" className="w-full border-b border-stone-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent transition-colors"></textarea>
                </div>
                <button className="w-full bg-stone-900 text-white py-4 text-xs uppercase tracking-widest hover:bg-amber-600 transition-colors duration-300">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest font-light">
          <div className="mb-4 md:mb-0">
            &copy; 2026 ORIGIN PIANO STUDIO. ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS</a>
            <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default OriginStudio;