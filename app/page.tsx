'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import {
  MapPin, Search, Star, Clock, Shield, Scissors, ChevronRight, Menu, X,
  Phone, Mail, Facebook, Twitter, Instagram, Youtube, CheckCircle,
  ArrowRight, Zap, Award, Users, TrendingUp, Ruler, Shirt, Heart,
  Baby, Briefcase, Gem, Loader2, Navigation, ChevronDown, Bell,
  Smartphone, Download, Play, Apple, MessageCircle, User, LogIn,
  Sparkles, Layers, Globe, BarChart3, CreditCard, RefreshCw
} from 'lucide-react'

const CITIES = ['Ahmedabad', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Jaipur', 'Surat']

const SERVICES = [
  { icon: Ruler,    name: 'Measurements',     desc: 'Precise body measurements at home',   color: 'from-orange-500 to-amber-500',  price: '₹149' },
  { icon: Scissors, name: 'Alterations',      desc: 'Quick fixes and size adjustments',    color: 'from-blue-500 to-cyan-500',     price: '₹199' },
  { icon: Shirt,    name: 'Stitching',        desc: 'Custom stitching for all garments',   color: 'from-purple-500 to-pink-500',   price: '₹499' },
  { icon: Heart,    name: 'Bridal Wear',      desc: 'Exquisite bridal outfit creation',    color: 'from-rose-500 to-pink-600',     price: '₹2999' },
  { icon: Star,     name: 'Traditional',      desc: 'Ethnic & traditional attire',         color: 'from-yellow-500 to-orange-500', price: '₹699' },
  { icon: Baby,     name: "Kids' Clothing",   desc: "Adorable outfits for little ones",    color: 'from-green-500 to-teal-500',    price: '₹349' },
  { icon: Gem,      name: 'Designer Wear',    desc: 'Premium designer clothing creation',  color: 'from-violet-500 to-purple-600', price: '₹1499' },
  { icon: Briefcase,name: 'Corporate Uniforms',desc: 'Professional uniform stitching',     color: 'from-slate-500 to-blue-600',    price: '₹899' },
]

const HOW_IT_WORKS = [
  { step: '01', icon: MapPin,       title: 'Share Your Location',  desc: 'Allow GPS or enter your location manually. We find tailors operating in your area.' },
  { step: '02', icon: Scissors,     title: 'Choose Service',       desc: 'Pick from measurements, stitching, alterations, bridal wear, and more.' },
  { step: '03', icon: Zap,          title: 'Tailor Accepts',       desc: 'Nearby tailors get notified. The first one to accept gets assigned to you.' },
  { step: '04', icon: CheckCircle,  title: 'Service Completed',    desc: 'Tailor arrives, serves you, you pay online. Rate your experience.' },
]

const TAILORS = [
  { name: 'Rajesh Kumar',    rating: 4.9, reviews: 234, specialty: 'Men\'s Clothing & Suits',     city: 'Mumbai',     orders: 1240, badge: 'Top Rated', img: '👨' },
  { name: 'Priya Sharma',    rating: 4.8, reviews: 189, specialty: 'Bridal & Designer Wear',      city: 'Delhi',      orders: 890,  badge: 'Expert',    img: '👩' },
  { name: 'Mohammed Iqbal',  rating: 4.9, reviews: 312, specialty: 'Alterations & Stitching',     city: 'Ahmedabad',  orders: 1560, badge: 'Top Rated', img: '👨‍🦱' },
  { name: 'Sunita Devi',     rating: 4.7, reviews: 145, specialty: 'Women\'s & Kids\' Clothing',  city: 'Bangalore',  orders: 672,  badge: 'Verified',  img: '👩‍🦰' },
  { name: 'Arjun Mehta',     rating: 4.8, reviews: 276, specialty: 'Traditional & Ethnic Wear',  city: 'Pune',       orders: 1100, badge: 'Expert',    img: '👨‍🦲' },
  { name: 'Kavitha Nair',    rating: 4.9, reviews: 198, specialty: 'Corporate Uniforms & Formal', city: 'Chennai',    orders: 945,  badge: 'Top Rated', img: '👩‍🦱' },
]

const TESTIMONIALS = [
  { name: 'Ananya Singh', city: 'Mumbai', rating: 5, text: 'Absolutely loved the experience! The tailor arrived within 20 minutes, took measurements perfectly, and the dress was stitched exactly as I wanted. TailorRide is a game-changer!', avatar: '😊', service: 'Bridal Wear' },
  { name: 'Rohan Verma',  city: 'Delhi',  rating: 5, text: 'Super convenient! Had my suit altered in just 2 hours. The tailor was professional, skilled, and very polite. Will definitely use this again.', avatar: '🤩', service: 'Suit Alteration' },
  { name: 'Meera Patel',  city: 'Ahmedabad', rating: 5, text: 'Best tailoring app in India! Ordered 5 traditional outfits for a wedding. All were perfect. Live tracking feature is amazing – I knew exactly when the tailor would arrive!', avatar: '🥰', service: 'Traditional Wear' },
]

const STATS = [
  { value: 500,   suffix: '+', label: 'Verified Tailors',    icon: Users },
  { value: 50,    suffix: '+', label: 'Cities Covered',      icon: Globe },
  { value: 50000, suffix: '+', label: 'Orders Completed',    icon: CheckCircle },
  { value: 4.8,   suffix: '★', label: 'Average Rating',      icon: Star },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const stepValue = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += stepValue
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref}>
      {value % 1 !== 0 ? count.toFixed(1) : count.toLocaleString()}{suffix}
    </div>
  )
}

export default function HomePage() {
  const [location, setLocation] = useState('')
  const [detecting, setDetecting] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState<number | null>(null)
  const [notifVisible, setNotifVisible] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [cityDropdown, setCityDropdown] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setNotifVisible(true), 3000)
    const hideTimer = setTimeout(() => setNotifVisible(false), 7000)
    return () => { clearTimeout(timer); clearTimeout(hideTimer) }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % TESTIMONIALS.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const detectLocation = () => {
    setDetecting(true)
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setTimeout(() => {
            setLocation('Ahmedabad, Gujarat')
            setDetecting(false)
          }, 1500)
        },
        () => {
          setTimeout(() => {
            setLocation('Mumbai, Maharashtra')
            setDetecting(false)
          }, 1500)
        }
      )
    } else {
      setTimeout(() => {
        setLocation('Delhi, NCR')
        setDetecting(false)
      }, 1500)
    }
  }

  return (
    <div className="min-h-screen" style={{ background: '#0A0F1E', color: '#fff' }}>

      {/* ── LIVE NOTIFICATION TOAST ── */}
      {notifVisible && (
        <div className="fixed top-6 right-6 z-50 notif-slide">
          <div className="glass rounded-2xl p-4 flex items-center gap-3 shadow-2xl"
               style={{ border: '1px solid rgba(16,185,129,0.3)', maxWidth: '300px' }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                 style={{ background: 'rgba(16,185,129,0.2)' }}>
              🧵
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Tailor just completed a job!</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Rajesh Kumar · Andheri West, Mumbai</p>
            </div>
            <div className="online-dot flex-shrink-0"></div>
          </div>
        </div>
      )}

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass-dark shadow-2xl' : 'bg-transparent'
      }`}>
        <div className="container-custom flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                 style={{ background: 'linear-gradient(135deg, #FF6B00, #FF8C00)' }}>
              ✂
            </div>
            <span className="text-xl font-bold">
              Tailor<span style={{ color: '#FF6B00' }}>Ride</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {[['Services', '#services'], ['How It Works', '#how-it-works'], ['Cities', '#cities'], ['About', '#about']].map(([label, href]) => (
              <a key={label} href={href}
                 className="text-sm transition-colors hover:text-orange-400"
                 style={{ color: 'rgba(255,255,255,0.6)' }}>
                {label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/auth/login" className="btn-outline text-sm py-2 px-5">
              Login
            </Link>
            <Link href="/tailor/join" className="btn-primary text-sm py-2 px-5">
              Become a Tailor
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)}
                  className="md:hidden p-2 rounded-lg glass">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden glass-dark border-t"
               style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
            <div className="container-custom py-4 flex flex-col gap-3">
              {[['Services', '#services'], ['How It Works', '#how-it-works'], ['Cities', '#cities']].map(([label, href]) => (
                <a key={label} href={href} onClick={() => setMenuOpen(false)}
                   className="py-2 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {label}
                </a>
              ))}
              <div className="flex gap-3 pt-2">
                <Link href="/auth/login" className="btn-outline text-sm py-2 px-4 flex-1 text-center">Login</Link>
                <Link href="/tailor/join" className="btn-primary text-sm py-2 px-4 flex-1 text-center">Join as Tailor</Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO SECTION ── */}
      <section className="hero-bg relative min-h-screen flex items-center pt-16 overflow-hidden">

        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
               style={{ background: 'radial-gradient(circle, #FF6B00, transparent)' }}></div>
          <div className="absolute top-1/3 -right-20 w-64 h-64 rounded-full opacity-10 blur-3xl"
               style={{ background: 'radial-gradient(circle, #10B981, transparent)' }}></div>
          <div className="absolute bottom-20 left-1/4 w-48 h-48 rounded-full opacity-10 blur-3xl"
               style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }}></div>
        </div>

        {/* Grid lines background */}
        <div className="absolute inset-0 opacity-5"
             style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
        </div>

        <div className="container-custom w-full py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 text-xs font-semibold"
                   style={{ background: 'rgba(255,107,0,0.12)', border: '1px solid rgba(255,107,0,0.25)', color: '#FF6B00' }}>
                <span className="online-dot" style={{ width: 8, height: 8 }}></span>
                <span>500+ Tailors Online Right Now</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
                Book a Professional<br />
                <span className="gradient-text">Tailor</span> at Your<br />
                <span style={{ color: 'rgba(255,255,255,0.9)' }}>Doorstep</span>
              </h1>

              <p className="text-lg mb-8 leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '500px' }}>
                Get measurements, fittings, alterations, and stitching services from
                <strong style={{ color: 'rgba(255,255,255,0.9)' }}> verified local tailors</strong> within minutes.
                Like Uber – but for tailoring.
              </p>

              {/* Location Input */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8" style={{ maxWidth: '520px' }}>
                <div className="flex-1 flex items-center gap-3 glass rounded-2xl px-4 py-3"
                     style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
                  <MapPin size={18} style={{ color: '#FF6B00', flexShrink: 0 }} />
                  <input
                    type="text"
                    placeholder="Enter your location..."
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="bg-transparent outline-none text-sm w-full"
                    style={{ color: 'white' }}
                  />
                  {location && (
                    <button onClick={() => setLocation('')} className="ml-1">
                      <X size={14} style={{ color: 'rgba(255,255,255,0.4)' }} />
                    </button>
                  )}
                </div>
                <button
                  onClick={detectLocation}
                  disabled={detecting}
                  className="flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-medium transition-all"
                  style={{ background: 'rgba(255,107,0,0.15)', border: '1px solid rgba(255,107,0,0.3)', color: '#FF6B00', whiteSpace: 'nowrap' }}
                >
                  {detecting
                    ? <><Loader2 size={16} className="animate-spin" /> Detecting...</>
                    : <><Navigation size={16} /> Use GPS</>
                  }
                </button>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link href="/book" className="btn-primary flex items-center gap-2 text-base">
                  <Scissors size={18} />
                  Book Now
                  <ArrowRight size={16} />
                </Link>
                <Link href="/tailor/join" className="btn-outline flex items-center gap-2 text-base">
                  <User size={18} />
                  Become a Tailor
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-6 mt-8">
                {[
                  { icon: Shield, text: 'KYC Verified' },
                  { icon: Clock,  text: 'Avg. 15 min arrival' },
                  { icon: Star,   text: '4.8★ Rated' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-sm"
                       style={{ color: 'rgba(255,255,255,0.5)' }}>
                    <Icon size={14} style={{ color: '#FF6B00' }} />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – Floating App Cards */}
            <div className="relative hidden lg:flex justify-center items-center min-h-[500px]">

              {/* Main app mockup card */}
              <div className="float-2 relative z-10">
                <div className="glass rounded-3xl p-6 w-72 shadow-2xl"
                     style={{ border: '1px solid rgba(255,107,0,0.2)' }}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                         style={{ background: 'linear-gradient(135deg,#FF6B00,#FF8C00)' }}>✂</div>
                    <div>
                      <p className="font-bold text-sm">TailorRide</p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Finding nearby tailors...</p>
                    </div>
                  </div>

                  {/* Simulated map */}
                  <div className="rounded-2xl mb-4 relative overflow-hidden" style={{ height: '140px', background: '#0F172A' }}>
                    <div className="map-placeholder absolute inset-0"></div>
                    {/* Tailor dots */}
                    {[{ x: '30%', y: '40%', name: 'Rajesh' }, { x: '60%', y: '25%', name: 'Priya' }, { x: '50%', y: '65%', name: 'Arjun' }].map(dot => (
                      <div key={dot.name} className="absolute" style={{ left: dot.x, top: dot.y }}>
                        <div className="relative">
                          <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                               style={{ background: '#FF6B00' }}>T</div>
                          <div className="absolute inset-0 rounded-full animate-ping opacity-30"
                               style={{ background: '#FF6B00' }}></div>
                        </div>
                      </div>
                    ))}
                    {/* Customer dot */}
                    <div className="absolute" style={{ left: '45%', top: '45%' }}>
                      <div className="w-4 h-4 rounded-full border-2" style={{ background: '#10B981', borderColor: 'white' }}></div>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 rounded-lg px-3 py-1.5 text-xs"
                         style={{ background: 'rgba(255,107,0,0.2)', color: '#FF6B00' }}>
                      3 tailors available near you
                    </div>
                  </div>

                  {/* Tailor card */}
                  <div className="flex items-center justify-between p-3 rounded-2xl"
                       style={{ background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)' }}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">👨</span>
                      <div>
                        <p className="text-sm font-semibold">Rajesh Kumar</p>
                        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>⭐ 4.9 · 1.2 km away</p>
                      </div>
                    </div>
                    <button className="text-xs px-3 py-1.5 rounded-xl font-semibold"
                            style={{ background: '#FF6B00', color: 'white' }}>
                      Book
                    </button>
                  </div>
                </div>
              </div>

              {/* Status card - top right */}
              <div className="float-1 absolute top-8 -right-4 glass rounded-2xl p-4 w-48"
                   style={{ border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="online-dot"></div>
                  <span className="text-xs font-medium" style={{ color: '#10B981' }}>Tailor En Route</span>
                </div>
                <p className="text-2xl font-bold mb-1">8 min</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>ETA to your door</p>
                <div className="progress-bar mt-2">
                  <div className="progress-fill" style={{ width: '65%' }}></div>
                </div>
              </div>

              {/* Rating card - bottom left */}
              <div className="float-3 absolute bottom-16 -left-8 glass rounded-2xl p-4 w-44"
                   style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="stars text-xl mb-1">★★★★★</div>
                <p className="text-sm font-bold">4.9 / 5.0</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>234 reviews</p>
              </div>

              {/* Order count badge */}
              <div className="float-1 absolute top-32 -left-12 glass rounded-2xl p-3"
                   style={{ border: '1px solid rgba(139,92,246,0.3)' }}>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Orders Today</p>
                <p className="text-2xl font-black" style={{ color: '#A78BFA' }}>284</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
             style={{ color: 'rgba(255,255,255,0.3)' }}>
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown size={16} className="animate-bounce" />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background: '#0F172A', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-custom py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ value, suffix, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="flex justify-center mb-2">
                  <Icon size={20} style={{ color: '#FF6B00' }} />
                </div>
                <div className="text-3xl md:text-4xl font-black gradient-text">
                  <AnimatedCounter value={value} suffix={suffix} />
                </div>
                <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24" style={{ background: '#0A0F1E' }}>
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold mb-3 tracking-widest uppercase" style={{ color: '#FF6B00' }}>Simple Process</p>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              How <span className="gradient-text">TailorRide</span> Works
            </h2>
            <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '500px', margin: '0 auto' }}>
              Book a tailor in under 2 minutes. It's as easy as ordering a cab.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connector line desktop */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 z-0"
                 style={{ background: 'linear-gradient(90deg, rgba(255,107,0,0.4), rgba(255,107,0,0.1), rgba(255,107,0,0.4))', left: '12.5%', right: '12.5%' }}>
            </div>

            {HOW_IT_WORKS.map(({ step, icon: Icon, title, desc }, index) => (
              <div key={step} className="relative z-10 text-center group">
                <div className="flex justify-center mb-5">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110"
                         style={{ background: 'linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,107,0,0.05))', border: '1px solid rgba(255,107,0,0.3)' }}>
                      <Icon size={28} style={{ color: '#FF6B00' }} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                         style={{ background: '#FF6B00', color: 'white' }}>
                      {index + 1}
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-3">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{desc}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Link href="/book" className="btn-primary flex items-center gap-2">
              Start Booking Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24" style={{ background: '#0F172A' }}>
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold mb-3 tracking-widest uppercase" style={{ color: '#10B981' }}>Our Services</p>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Everything <span className="gradient-text">Tailoring</span> You Need
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)' }}>
              From quick alterations to elaborate bridal wear — we do it all, at your home.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SERVICES.map(({ icon: Icon, name, desc, color, price }, i) => (
              <div
                key={name}
                onClick={() => setActiveService(activeService === i ? null : i)}
                className="card-hover cursor-pointer rounded-2xl p-5 transition-all"
                style={{
                  background: activeService === i ? 'rgba(255,107,0,0.1)' : 'rgba(255,255,255,0.03)',
                  border: activeService === i ? '1px solid rgba(255,107,0,0.3)' : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br ${color}`}>
                  <Icon size={22} color="white" />
                </div>
                <h3 className="font-bold text-sm mb-1">{name}</h3>
                <p className="text-xs mb-3" style={{ color: 'rgba(255,255,255,0.45)' }}>{desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ color: '#10B981' }}>From {price}</span>
                  <ChevronRight size={14} style={{ color: '#FF6B00' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE MATCHING DEMO ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: '#0A0F1E' }}>
        <div className="absolute inset-0 opacity-5"
             style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #FF6B00 1px, transparent 1px), radial-gradient(circle at 80% 20%, #10B981 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
        </div>
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold mb-3 tracking-widest uppercase" style={{ color: '#FF6B00' }}>Real-Time Matching</p>
              <h2 className="text-3xl md:text-4xl font-black mb-6">
                First Tailor to Accept<br />
                <span className="gradient-text">Gets the Job</span>
              </h2>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Just like Uber or Rapido. You place a request — all nearby online tailors
                get notified instantly. The fastest one to accept gets assigned. No waiting, no calling.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Zap,       text: 'Instant notifications to all nearby tailors' },
                  { icon: Users,     text: 'Real-time competitive acceptance system' },
                  { icon: MapPin,    text: 'Live GPS tracking from acceptance to arrival' },
                  { icon: Shield,    text: 'All tailors are KYC verified and background checked' },
                  { icon: RefreshCw, text: 'One-click rebooking for previous orders' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                         style={{ background: 'rgba(255,107,0,0.15)' }}>
                      <Icon size={14} style={{ color: '#FF6B00' }} />
                    </div>
                    <p className="text-sm pt-1.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking flow demo */}
            <div className="space-y-3">
              {[
                { status: 'done',    icon: '📍', title: 'Request Placed',      sub: 'Alteration needed · Andheri West', time: '2:31 PM' },
                { status: 'done',    icon: '📡', title: 'Broadcast to 12 Tailors', sub: 'Within 3 km radius',           time: '2:31 PM' },
                { status: 'active',  icon: '⚡', title: 'Rajesh Kumar Accepted', sub: '1.2 km away · ⭐ 4.9',           time: '2:32 PM' },
                { status: 'pending', icon: '🛵', title: 'Tailor En Route',      sub: 'ETA: 8 minutes',                  time: '' },
                { status: 'pending', icon: '✂️', title: 'Service In Progress',  sub: '',                                time: '' },
                { status: 'pending', icon: '✅', title: 'Completed & Rated',    sub: '',                                time: '' },
              ].map(({ status, icon, title, sub, time }, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl transition-all"
                     style={{
                       background: status === 'active' ? 'rgba(255,107,0,0.12)' : status === 'done' ? 'rgba(16,185,129,0.06)' : 'rgba(255,255,255,0.03)',
                       border: status === 'active' ? '1px solid rgba(255,107,0,0.3)' : status === 'done' ? '1px solid rgba(16,185,129,0.2)' : '1px solid rgba(255,255,255,0.05)',
                     }}>
                  <div className="text-2xl w-10 text-center">{icon}</div>
                  <div className="flex-1">
                    <p className={`text-sm font-semibold ${status === 'pending' ? 'opacity-40' : ''}`}>{title}</p>
                    {sub && <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{sub}</p>}
                  </div>
                  {time && <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{time}</span>}
                  {status === 'done' && <CheckCircle size={16} style={{ color: '#10B981' }} />}
                  {status === 'active' && <div className="online-dot"></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED TAILORS ── */}
      <section className="py-24" style={{ background: '#0F172A' }}>
        <div className="container-custom">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-semibold mb-3 tracking-widest uppercase" style={{ color: '#FF6B00' }}>Top Tailors</p>
              <h2 className="text-3xl md:text-4xl font-black">
                Meet Our <span className="gradient-text">Expert Tailors</span>
              </h2>
            </div>
            <Link href="/book" className="hidden md:flex items-center gap-2 text-sm" style={{ color: '#FF6B00' }}>
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TAILORS.map((tailor) => (
              <div key={tailor.name} className="card-hover rounded-2xl p-5 group"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                         style={{ background: 'rgba(255,255,255,0.05)' }}>
                      {tailor.img}
                    </div>
                    <div className="absolute -bottom-1 -right-1 online-dot" style={{ width: 12, height: 12 }}></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-sm">{tailor.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>{tailor.specialty}</p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-lg flex-shrink-0 font-medium"
                            style={{ background: 'rgba(255,107,0,0.15)', color: '#FF6B00' }}>
                        {tailor.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center p-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <p className="text-base font-bold">{tailor.rating}</p>
                    <p className="text-xs" style={{ color: '#F59E0B' }}>★ Rating</p>
                  </div>
                  <div className="text-center p-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <p className="text-base font-bold">{tailor.reviews}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Reviews</p>
                  </div>
                  <div className="text-center p-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <p className="text-base font-bold">{tailor.orders}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Orders</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    <MapPin size={12} style={{ color: '#FF6B00' }} />
                    {tailor.city}
                  </div>
                  <Link href="/book" className="text-xs px-4 py-2 rounded-xl font-semibold transition-all group-hover:scale-105"
                        style={{ background: 'linear-gradient(135deg,#FF6B00,#FF8C00)', color: 'white' }}>
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY TAILORRIDE ── */}
      <section className="py-24" style={{ background: '#0A0F1E' }}>
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold mb-3 tracking-widest uppercase" style={{ color: '#10B981' }}>Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-black">
              The Smarter Way to<br /><span className="gradient-text">Get Clothes Tailored</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,         color: '#FF6B00',
                title: 'Lightning Fast',
                desc: 'Place a request and get a tailor at your door in as little as 15 minutes. No phone calls, no waiting.',
                stat: '< 15 min', statLabel: 'Average Arrival'
              },
              {
                icon: Shield,      color: '#10B981',
                title: 'Fully Verified',
                desc: 'Every tailor on our platform undergoes Aadhaar verification, skill assessment, and background checks.',
                stat: '100%',     statLabel: 'KYC Verified'
              },
              {
                icon: CreditCard,  color: '#A78BFA',
                title: 'Secure Payments',
                desc: 'Pay via UPI, Razorpay, credit/debit cards, or net banking. Platform commission is auto-deducted.',
                stat: '₹0',       statLabel: 'Hidden Charges'
              },
              {
                icon: MapPin,      color: '#F59E0B',
                title: 'Live Tracking',
                desc: 'Track your tailor\'s real-time location from acceptance to your door. Know exactly when they arrive.',
                stat: 'Real-time', statLabel: 'GPS Tracking'
              },
              {
                icon: RefreshCw,   color: '#06B6D4',
                title: 'Easy Rebooking',
                desc: 'Loved a tailor? Save them as favorite and rebook with a single tap. Repeat previous orders instantly.',
                stat: '1-tap',    statLabel: 'Rebooking'
              },
              {
                icon: Award,       color: '#EC4899',
                title: 'Quality Guarantee',
                desc: 'Not satisfied? We offer free alterations and dispute resolution. Your satisfaction is our promise.',
                stat: '100%',     statLabel: 'Satisfaction'
              },
            ].map(({ icon: Icon, color, title, desc, stat, statLabel }) => (
              <div key={title} className="card-hover rounded-2xl p-6"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                     style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                  <Icon size={22} style={{ color }} />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>{desc}</p>
                <div className="flex items-center gap-2 pt-4"
                     style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <span className="text-xl font-black" style={{ color }}>{stat}</span>
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{statLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24" style={{ background: '#0F172A' }}>
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold mb-3 tracking-widest uppercase" style={{ color: '#FF6B00' }}>What Customers Say</p>
            <h2 className="text-3xl md:text-4xl font-black">
              <span className="gradient-text">Real Reviews</span> from Real Customers
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name}
                   className="card-hover rounded-2xl p-6"
                   style={{
                     background: i === currentTestimonial ? 'rgba(255,107,0,0.08)' : 'rgba(255,255,255,0.03)',
                     border: i === currentTestimonial ? '1px solid rgba(255,107,0,0.25)' : '1px solid rgba(255,255,255,0.06)',
                     transition: 'all 0.5s ease'
                   }}>
                <div className="stars text-lg mb-4">{'★'.repeat(t.rating)}</div>
                <p className="text-sm leading-relaxed mb-6 italic" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  "{t.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{t.avatar}</span>
                    <div>
                      <p className="text-sm font-bold">{t.name}</p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.city}</p>
                    </div>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full"
                        style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981' }}>
                    {t.service}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button key={i}
                      onClick={() => setCurrentTestimonial(i)}
                      className="rounded-full transition-all"
                      style={{
                        width: i === currentTestimonial ? 24 : 8, height: 8,
                        background: i === currentTestimonial ? '#FF6B00' : 'rgba(255,255,255,0.15)'
                      }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CITIES ── */}
      <section id="cities" className="py-20" style={{ background: '#0A0F1E' }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold mb-3 tracking-widest uppercase" style={{ color: '#FF6B00' }}>Available Cities</p>
            <h2 className="text-3xl font-black">Serving <span className="gradient-text">50+ Cities</span> Across India</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[...CITIES, 'Lucknow', 'Bhopal', 'Nagpur', 'Coimbatore', 'Indore', 'Vadodara', 'Agra', 'Visakhapatnam'].map(city => (
              <button key={city}
                      onClick={() => setLocation(`${city}, India`)}
                      className="px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}
                      onMouseEnter={e => {
                        (e.target as HTMLElement).style.background = 'rgba(255,107,0,0.15)'
                        ;(e.target as HTMLElement).style.borderColor = 'rgba(255,107,0,0.3)'
                        ;(e.target as HTMLElement).style.color = '#FF6B00'
                      }}
                      onMouseLeave={e => {
                        (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.05)'
                        ;(e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'
                        ;(e.target as HTMLElement).style.color = 'rgba(255,255,255,0.7)'
                      }}>
                📍 {city}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── APP DOWNLOAD ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: '#0F172A' }}>
        <div className="absolute inset-0 opacity-10"
             style={{ background: 'radial-gradient(ellipse at center, #FF6B00 0%, transparent 70%)' }}></div>
        <div className="container-custom relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <p className="text-sm font-semibold mb-4 tracking-widest uppercase" style={{ color: '#FF6B00' }}>Mobile App</p>
              <h2 className="text-3xl md:text-4xl font-black mb-4">
                Download the <span className="gradient-text">TailorRide App</span>
              </h2>
              <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Book tailors on the go. Real-time notifications, live tracking, and one-tap payments — all in your pocket.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-3 px-6 py-3 rounded-2xl font-medium transition-all hover:scale-105"
                        style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}>
                  <Apple size={24} />
                  <div className="text-left">
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Download on the</p>
                    <p className="text-sm font-bold">App Store</p>
                  </div>
                </button>
                <button className="flex items-center gap-3 px-6 py-3 rounded-2xl font-medium transition-all hover:scale-105"
                        style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}>
                  <Play size={24} fill="white" />
                  <div className="text-left">
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Get it on</p>
                    <p className="text-sm font-bold">Google Play</p>
                  </div>
                </button>
              </div>
              <div className="flex items-center gap-4 mt-6">
                {[['4.8★', 'App Rating'], ['10K+', 'Downloads'], ['99%', 'Uptime']].map(([val, label]) => (
                  <div key={label} className="text-center">
                    <p className="text-lg font-black" style={{ color: '#FF6B00' }}>{val}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div className="glass rounded-3xl p-8 text-center" style={{ border: '1px solid rgba(255,107,0,0.2)' }}>
              <div className="w-40 h-40 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                   style={{ background: 'rgba(255,255,255,0.05)', border: '2px dashed rgba(255,107,0,0.3)' }}>
                <div>
                  <p className="text-4xl mb-2">📱</p>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>QR Code</p>
                </div>
              </div>
              <p className="text-sm font-medium mb-1">Scan to Download</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Available on iOS & Android</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── BECOME A TAILOR CTA ── */}
      <section className="py-20" style={{ background: '#0A0F1E' }}>
        <div className="container-custom">
          <div className="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
               style={{ background: 'linear-gradient(135deg, rgba(255,107,0,0.15) 0%, rgba(255,107,0,0.05) 50%, rgba(16,185,129,0.08) 100%)', border: '1px solid rgba(255,107,0,0.2)' }}>
            <div className="absolute inset-0 opacity-5"
                 style={{ background: 'radial-gradient(ellipse at center, #FF6B00 0%, transparent 60%)' }}></div>
            <div className="relative z-10">
              <p className="text-5xl mb-4">🧵</p>
              <h2 className="text-3xl md:text-4xl font-black mb-4">
                Are You a Tailor? <span className="gradient-text">Join TailorRide</span>
              </h2>
              <p className="text-lg mb-8 mx-auto" style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '500px' }}>
                Earn ₹500–₹2000 per day doing what you love. Set your own hours, work in your area, and grow your tailoring business.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {['₹800+ avg daily earnings', 'Set your own schedule', 'Work near your home', 'Weekly payouts', 'Free onboarding'].map(b => (
                  <div key={b} className="flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                       style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <CheckCircle size={14} style={{ color: '#10B981' }} />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
              <Link href="/tailor/join" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
                Register as Tailor Partner
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#060A14', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-custom py-16">
          <div className="grid md:grid-cols-5 gap-10 mb-12">

            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg,#FF6B00,#FF8C00)' }}>✂</div>
                <span className="text-xl font-bold">Tailor<span style={{ color: '#FF6B00' }}>Ride</span></span>
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.45)' }}>
                India's first on-demand tailoring marketplace. Book verified local tailors for measurements, stitching, alterations, and premium services — right at your doorstep.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { Icon: Facebook,  color: '#1877F2' },
                  { Icon: Twitter,   color: '#1DA1F2' },
                  { Icon: Instagram, color: '#E1306C' },
                  { Icon: Youtube,   color: '#FF0000' },
                ].map(({ Icon, color }) => (
                  <button key={color}
                          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                          onMouseEnter={e => (e.currentTarget.style.background = `${color}22`)}
                          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}>
                    <Icon size={16} style={{ color }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: 'Services',
                links: ['Measurements', 'Stitching', 'Alterations', 'Bridal Wear', 'Corporate Uniforms', 'Traditional Wear']
              },
              {
                title: 'Company',
                links: ['About Us', 'Careers', 'Blog', 'Press', 'Partner with Us', 'Investor Relations']
              },
              {
                title: 'Support',
                links: ['Help Center', 'Safety', 'Cancellation Policy', 'Refund Policy', 'Terms of Service', 'Privacy Policy']
              },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 className="text-sm font-bold mb-5 tracking-wide" style={{ color: 'rgba(255,255,255,0.8)' }}>{title}</h4>
                <ul className="space-y-3">
                  {links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm transition-colors hover:text-orange-400"
                         style={{ color: 'rgba(255,255,255,0.4)' }}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact & bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
               style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex flex-wrap items-center gap-6">
              <a href="tel:+918000001234" className="flex items-center gap-2 text-sm hover:text-orange-400 transition-colors"
                 style={{ color: 'rgba(255,255,255,0.4)' }}>
                <Phone size={14} style={{ color: '#FF6B00' }} />
                +91 80000 01234
              </a>
              <a href="mailto:support@tailorride.in" className="flex items-center gap-2 text-sm hover:text-orange-400 transition-colors"
                 style={{ color: 'rgba(255,255,255,0.4)' }}>
                <Mail size={14} style={{ color: '#FF6B00' }} />
                support@tailorride.in
              </a>
              <div className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                <MessageCircle size={14} style={{ color: '#10B981' }} />
                Live Chat 24/7
              </div>
            </div>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
              © 2026 TailorRide Technologies Pvt. Ltd. · All rights reserved. · Made in India 🇮🇳
            </p>
          </div>
        </div>
      </footer>

      {/* ── STICKY BOOK NOW BUTTON (mobile) ── */}
      <div className="fixed bottom-6 left-0 right-0 flex justify-center z-30 md:hidden">
        <Link href="/book"
              className="btn-primary flex items-center gap-2 px-8 py-3.5 rounded-full shadow-2xl text-base font-bold glow-orange">
          <Scissors size={18} />
          Book a Tailor Now
        </Link>
      </div>
    </div>
  )
}
