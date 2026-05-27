'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowLeft, ArrowRight, MapPin, Scissors, Clock, Upload, MessageSquare,
  CheckCircle, Loader2, Search, Star, Navigation, X, ChevronRight,
  Phone, Ruler, Shirt, Heart, Baby, Briefcase, Gem, User, Calendar,
  AlertCircle, Info
} from 'lucide-react'

const SERVICES = [
  {
    id: 'measurements',
    icon: '📐', name: 'Measurements', price: 149,
    sub: ['New Measurement', 'Re-measurement', 'Full Body Profile'],
    duration: '30-45 min', popular: false,
  },
  {
    id: 'alterations',
    icon: '✂️', name: 'Alterations', price: 199,
    sub: ['Pant Alteration', 'Shirt Alteration', 'Blouse Alteration', 'Suit Alteration', 'Length Adjustment'],
    duration: '1-2 hrs', popular: true,
  },
  {
    id: 'stitching',
    icon: '🧵', name: 'Stitching', price: 499,
    sub: ["Men's Clothing", "Women's Clothing", "Kids' Clothing", 'Traditional Wear'],
    duration: '3-5 days', popular: false,
  },
  {
    id: 'bridal',
    icon: '👗', name: 'Bridal Wear', price: 2999,
    sub: ['Bridal Lehenga', 'Wedding Consultation', 'Complete Bridal Outfit'],
    duration: '2-4 weeks', popular: false,
  },
  {
    id: 'traditional',
    icon: '🥻', name: 'Traditional Wear', price: 699,
    sub: ['Saree Blouse', 'Salwar Kameez', 'Kurta Pajama', 'Sherwani'],
    duration: '1-2 weeks', popular: false,
  },
  {
    id: 'kids',
    icon: '👶', name: "Kids' Clothing", price: 349,
    sub: ['Frocks', 'Shirts & Pants', 'School Uniforms', 'Party Wear'],
    duration: '2-4 days', popular: false,
  },
  {
    id: 'designer',
    icon: '💎', name: 'Designer Wear', price: 1499,
    sub: ['Evening Gowns', 'Indo-Western', 'Formal Suits', 'Custom Design'],
    duration: '1-3 weeks', popular: false,
  },
  {
    id: 'corporate',
    icon: '👔', name: 'Corporate Uniforms', price: 899,
    sub: ['Office Uniforms', 'Bulk Orders', 'Custom Logo Embroidery'],
    duration: '1-2 weeks', popular: false,
  },
]

const MOCK_TAILORS = [
  { id: 1, name: 'Rajesh Kumar',   rating: 4.9, reviews: 234, dist: '1.2 km', eta: '8 min',  price: 149, img: '👨',  specialty: 'Measurements & Alterations',  online: true },
  { id: 2, name: 'Priya Sharma',   rating: 4.8, reviews: 189, dist: '1.8 km', eta: '12 min', price: 149, img: '👩',  specialty: 'Designer & Bridal Wear',      online: true },
  { id: 3, name: 'Mohammed Iqbal', rating: 4.9, reviews: 312, dist: '2.1 km', eta: '15 min', price: 149, img: '👨‍🦱', specialty: 'All Types of Stitching',     online: true },
]

const STEPS = [
  { id: 1, label: 'Service' },
  { id: 2, label: 'Location' },
  { id: 3, label: 'Details' },
  { id: 4, label: 'Schedule' },
  { id: 5, label: 'Confirm' },
  { id: 6, label: 'Matching' },
]

interface BookingState {
  service: typeof SERVICES[0] | null
  subService: string
  address: string
  landmark: string
  notes: string
  images: string[]
  date: string
  time: string
  urgency: 'standard' | 'express' | 'scheduled'
  assignedTailor: typeof MOCK_TAILORS[0] | null
}

export default function BookPage() {
  const [step, setStep] = useState(1)
  const [booking, setBooking] = useState<BookingState>({
    service: null, subService: '', address: '', landmark: '',
    notes: '', images: [], date: '', time: '',
    urgency: 'standard', assignedTailor: null
  })
  const [detecting, setDetecting] = useState(false)
  const [searching, setSearching] = useState(false)
  const [searchProgress, setSearchProgress] = useState(0)
  const [countdown, setCountdown] = useState(30)
  const [found, setFound] = useState(false)
  const [tailorsNotified, setTailorsNotified] = useState(0)
  const [orderPlaced, setOrderPlaced] = useState(false)

  // Step 6 – searching animation
  useEffect(() => {
    if (step !== 6) return
    setSearching(true)
    setSearchProgress(0)
    setTailorsNotified(0)

    const progressInterval = setInterval(() => {
      setSearchProgress(p => {
        if (p >= 100) { clearInterval(progressInterval); return 100 }
        return p + 2
      })
      setTailorsNotified(n => Math.min(n + 1, 12))
    }, 120)

    const foundTimeout = setTimeout(() => {
      setSearching(false)
      setFound(true)
      setBooking(b => ({ ...b, assignedTailor: MOCK_TAILORS[0] }))
    }, 6500)

    return () => { clearInterval(progressInterval); clearTimeout(foundTimeout) }
  }, [step])

  // Countdown after tailor found
  useEffect(() => {
    if (!found) return
    setCountdown(30)
    const timer = setInterval(() => setCountdown(c => c - 1), 1000)
    return () => clearInterval(timer)
  }, [found])

  const detectLocation = () => {
    setDetecting(true)
    setTimeout(() => {
      setBooking(b => ({ ...b, address: '204, Shree Apartment, Andheri West, Mumbai – 400053' }))
      setDetecting(false)
    }, 2000)
  }

  const nextStep = () => setStep(s => Math.min(s + 1, 6))
  const prevStep = () => setStep(s => Math.max(s - 1, 1))

  const canNext = () => {
    if (step === 1) return !!booking.service
    if (step === 2) return booking.address.length > 5
    if (step === 4) return true
    return true
  }

  const totalPrice = () => {
    const base = booking.service?.price ?? 0
    if (booking.urgency === 'express') return Math.round(base * 1.5)
    return base
  }

  return (
    <div style={{ background: '#0A0F1E', minHeight: '100vh', color: '#fff' }}>

      {/* Header */}
      <div style={{ background: '#0F172A', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-custom flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-xl hover:bg-white/5 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <p className="font-bold">Book a Tailor</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Step {step} of {STEPS.length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full"
               style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981' }}>
            <div className="online-dot" style={{ width: 8, height: 8 }}></div>
            <span>12 Tailors Online Nearby</span>
          </div>
        </div>
      </div>

      {/* Step Progress */}
      <div className="container-custom py-6">
        <div className="flex items-center justify-between mb-8 relative">
          {/* Connector line */}
          <div className="absolute top-4 left-0 right-0 h-0.5 z-0"
               style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div className="h-full transition-all duration-500"
                 style={{ background: 'linear-gradient(90deg,#FF6B00,#FF8C00)', width: `${(step - 1) / (STEPS.length - 1) * 100}%` }}>
            </div>
          </div>
          {STEPS.map(s => (
            <div key={s.id} className="flex flex-col items-center gap-2 relative z-10">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                   style={{
                     background: step > s.id ? '#10B981' : step === s.id ? '#FF6B00' : '#1E293B',
                     color: step >= s.id ? 'white' : 'rgba(255,255,255,0.3)',
                     boxShadow: step === s.id ? '0 0 0 4px rgba(255,107,0,0.2)' : 'none'
                   }}>
                {step > s.id ? <CheckCircle size={14} /> : s.id}
              </div>
              <span className="text-xs hidden sm:block" style={{ color: step === s.id ? '#FF6B00' : 'rgba(255,255,255,0.35)' }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* ── STEP 1: SERVICE SELECTION ── */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-black mb-2">What service do you need?</h2>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>Select a service to get started</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {SERVICES.map(svc => (
                <button
                  key={svc.id}
                  onClick={() => setBooking(b => ({ ...b, service: svc, subService: '' }))}
                  className="text-left p-5 rounded-2xl transition-all hover:scale-[1.02] relative"
                  style={{
                    background: booking.service?.id === svc.id ? 'rgba(255,107,0,0.12)' : 'rgba(255,255,255,0.03)',
                    border: booking.service?.id === svc.id ? '2px solid rgba(255,107,0,0.5)' : '1px solid rgba(255,255,255,0.07)',
                  }}>
                  {svc.popular && (
                    <div className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full font-medium"
                         style={{ background: '#FF6B00', color: 'white' }}>Popular</div>
                  )}
                  <span className="text-3xl mb-3 block">{svc.icon}</span>
                  <h3 className="font-bold text-sm mb-1">{svc.name}</h3>
                  <p className="text-xs mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{svc.duration}</p>
                  <p className="text-sm font-bold" style={{ color: '#FF6B00' }}>From ₹{svc.price}</p>
                </button>
              ))}
            </div>

            {booking.service && (
              <div className="rounded-2xl p-5" style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)' }}>
                <p className="text-sm font-semibold mb-3">Select sub-service for <span style={{ color: '#FF6B00' }}>{booking.service.name}</span>:</p>
                <div className="flex flex-wrap gap-2">
                  {booking.service.sub.map(s => (
                    <button key={s}
                            onClick={() => setBooking(b => ({ ...b, subService: s }))}
                            className="px-4 py-2 rounded-xl text-sm transition-all"
                            style={{
                              background: booking.subService === s ? '#FF6B00' : 'rgba(255,255,255,0.06)',
                              color: booking.subService === s ? 'white' : 'rgba(255,255,255,0.7)',
                              border: booking.subService === s ? 'none' : '1px solid rgba(255,255,255,0.1)',
                            }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── STEP 2: LOCATION ── */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-black mb-2">Where should the tailor come?</h2>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>Enter your address for the home visit</p>

            {/* Simulated Map */}
            <div className="rounded-2xl mb-5 relative overflow-hidden" style={{ height: '220px' }}>
              <div className="map-placeholder absolute inset-0 rounded-2xl"
                   style={{ background: '#0F172A' }}>
                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-20"
                     style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
                </div>
                {/* Road lines */}
                <div className="absolute" style={{ top: '45%', left: 0, right: 0, height: 2, background: 'rgba(255,255,255,0.08)' }}></div>
                <div className="absolute" style={{ left: '40%', top: 0, bottom: 0, width: 2, background: 'rgba(255,255,255,0.08)' }}></div>
                {/* Center pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center"
                         style={{ background: '#FF6B00', boxShadow: '0 0 0 8px rgba(255,107,0,0.2)' }}>
                      <MapPin size={16} color="white" />
                    </div>
                    <div className="w-2 h-2 rounded-full mt-1" style={{ background: '#FF6B00' }}></div>
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-xs text-center py-2 rounded-xl"
                     style={{ background: 'rgba(0,0,0,0.6)' }}>
                  📍 Tap to adjust pin location
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-xs mb-2 font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    Full Address *
                  </label>
                  <input
                    className="input-field"
                    placeholder="Flat/House No, Building, Street, Area..."
                    value={booking.address}
                    onChange={e => setBooking(b => ({ ...b, address: e.target.value }))}
                  />
                </div>
                <button onClick={detectLocation} disabled={detecting}
                        className="self-end p-3 rounded-xl transition-all flex-shrink-0"
                        style={{ background: 'rgba(255,107,0,0.15)', border: '1px solid rgba(255,107,0,0.3)', color: '#FF6B00' }}>
                  {detecting ? <Loader2 size={18} className="animate-spin" /> : <Navigation size={18} />}
                </button>
              </div>

              <div>
                <label className="block text-xs mb-2 font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Landmark (optional)
                </label>
                <input className="input-field" placeholder="Near Metro station, Temple, Mall..."
                       value={booking.landmark}
                       onChange={e => setBooking(b => ({ ...b, landmark: e.target.value }))} />
              </div>

              {/* Saved Addresses */}
              <div>
                <p className="text-xs mb-3 font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>SAVED ADDRESSES</p>
                {[
                  { icon: '🏠', label: 'Home', addr: '204, Shree Apt, Andheri West, Mumbai' },
                  { icon: '🏢', label: 'Office', addr: '12, BKC Tower, Bandra Kurla Complex' },
                ].map(a => (
                  <button key={a.label}
                          onClick={() => setBooking(b => ({ ...b, address: a.addr }))}
                          className="w-full flex items-center gap-3 p-3 rounded-xl mb-2 text-left transition-all hover:bg-white/5"
                          style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-xl">{a.icon}</span>
                    <div>
                      <p className="text-sm font-semibold">{a.label}</p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{a.addr}</p>
                    </div>
                    <ChevronRight size={14} className="ml-auto" style={{ color: 'rgba(255,255,255,0.3)' }} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 3: DETAILS ── */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-black mb-2">Add more details</h2>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Help the tailor understand your requirements
            </p>

            {/* Image Upload */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Reference Images (optional)</label>
              <div className="grid grid-cols-4 gap-3">
                {[0, 1, 2].map(i => (
                  <div key={i} className="aspect-square rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-colors"
                       style={{ border: '2px dashed rgba(255,255,255,0.1)' }}>
                    <Upload size={20} style={{ color: 'rgba(255,255,255,0.3)' }} />
                    <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.3)' }}>Upload</p>
                  </div>
                ))}
                <div className="aspect-square rounded-2xl flex flex-col items-center justify-center"
                     style={{ border: '2px dashed rgba(255,107,0,0.3)', background: 'rgba(255,107,0,0.05)' }}>
                  <span className="text-2xl">📸</span>
                  <p className="text-xs mt-1" style={{ color: '#FF6B00' }}>Camera</p>
                </div>
              </div>
              <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.3)' }}>
                Add photos of your fabric, design inspiration, or existing garment
              </p>
            </div>

            {/* Special Notes */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Special Instructions</label>
              <textarea
                className="input-field resize-none"
                rows={4}
                placeholder="Describe your requirements... e.g., 'I want a kurta in silk fabric, similar to the reference image, with embroidery on the neckline.'"
                value={booking.notes}
                onChange={e => setBooking(b => ({ ...b, notes: e.target.value }))}
              />
            </div>

            {/* Fabric info */}
            <div className="rounded-2xl p-4 flex items-start gap-3"
                 style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
              <Info size={16} style={{ color: '#3B82F6', flexShrink: 0, marginTop: 2 }} />
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                The tailor will bring a fabric catalog. You can also provide your own fabric. Fabric cost is charged separately.
              </p>
            </div>
          </div>
        )}

        {/* ── STEP 4: SCHEDULE ── */}
        {step === 4 && (
          <div>
            <h2 className="text-2xl font-black mb-2">When do you want the tailor?</h2>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>Choose your preferred time slot</p>

            {/* Urgency options */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { id: 'standard', icon: '🕐', label: 'Standard', desc: 'Book for today', extra: 'No extra charge' },
                { id: 'express',  icon: '⚡', label: 'Express',  desc: 'Within 30 min',  extra: '+50% charge', badge: 'Fastest' },
                { id: 'scheduled',icon: '📅', label: 'Scheduled',desc: 'Pick date & time', extra: 'Plan ahead' },
              ].map(u => (
                <button key={u.id}
                        onClick={() => setBooking(b => ({ ...b, urgency: u.id as 'standard' | 'express' | 'scheduled' }))}
                        className="p-4 rounded-2xl text-center transition-all"
                        style={{
                          background: booking.urgency === u.id ? 'rgba(255,107,0,0.12)' : 'rgba(255,255,255,0.03)',
                          border: booking.urgency === u.id ? '2px solid rgba(255,107,0,0.4)' : '1px solid rgba(255,255,255,0.07)',
                        }}>
                  {u.badge && (
                    <div className="text-xs px-2 py-0.5 rounded-full mb-2 font-medium inline-block"
                         style={{ background: '#FF6B00', color: 'white' }}>{u.badge}</div>
                  )}
                  <span className="text-2xl block mb-2">{u.icon}</span>
                  <p className="font-bold text-sm">{u.label}</p>
                  <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{u.desc}</p>
                  <p className="text-xs mt-1 font-medium" style={{ color: u.id === 'express' ? '#FF6B00' : '#10B981' }}>{u.extra}</p>
                </button>
              ))}
            </div>

            {booking.urgency === 'scheduled' && (
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs mb-2 font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>Date</label>
                  <input type="date" className="input-field"
                         value={booking.date}
                         min={new Date().toISOString().split('T')[0]}
                         onChange={e => setBooking(b => ({ ...b, date: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-xs mb-2 font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>Preferred Time</label>
                  <select className="input-field" value={booking.time}
                          onChange={e => setBooking(b => ({ ...b, time: e.target.value }))}>
                    <option value="">Select time slot</option>
                    {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Time slots quick pick */}
            {booking.urgency === 'standard' && (
              <div>
                <p className="text-sm font-semibold mb-3">Available slots today:</p>
                <div className="flex flex-wrap gap-2">
                  {['ASAP (Now)', '11:00 AM', '12:00 PM', '2:00 PM', '3:30 PM', '5:00 PM', '6:30 PM'].map(t => (
                    <button key={t}
                            onClick={() => setBooking(b => ({ ...b, time: t }))}
                            className="px-4 py-2 rounded-xl text-sm transition-all"
                            style={{
                              background: booking.time === t ? '#FF6B00' : 'rgba(255,255,255,0.06)',
                              color: booking.time === t ? 'white' : 'rgba(255,255,255,0.7)',
                              border: booking.time === t ? 'none' : '1px solid rgba(255,255,255,0.1)',
                            }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── STEP 5: CONFIRMATION ── */}
        {step === 5 && (
          <div>
            <h2 className="text-2xl font-black mb-2">Confirm Your Booking</h2>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>Review your details before placing the request</p>

            {/* Summary Card */}
            <div className="rounded-2xl p-6 mb-6" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="font-bold mb-4 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>Order Summary</h3>

              {[
                { label: 'Service',   value: `${booking.service?.icon} ${booking.service?.name}${booking.subService ? ` – ${booking.subService}` : ''}` },
                { label: 'Location',  value: booking.address || 'Not set' },
                { label: 'Timing',    value: booking.urgency === 'express' ? '⚡ Express (within 30 min)' : booking.time || 'ASAP' },
                { label: 'Notes',     value: booking.notes || 'No special instructions' },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span className="text-xs font-medium w-24 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</span>
                  <span className="text-sm flex-1" style={{ color: 'rgba(255,255,255,0.85)' }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="rounded-2xl p-5 mb-6" style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)' }}>
              <h3 className="font-bold mb-4">Price Estimate</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>Base service charge</span>
                  <span>₹{booking.service?.price ?? 0}</span>
                </div>
                {booking.urgency === 'express' && (
                  <div className="flex justify-between">
                    <span style={{ color: 'rgba(255,255,255,0.6)' }}>Express surcharge (50%)</span>
                    <span style={{ color: '#FF6B00' }}>+₹{Math.round((booking.service?.price ?? 0) * 0.5)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>Platform fee</span>
                  <span>₹0</span>
                </div>
                <div className="flex justify-between pt-3 font-bold text-base"
                     style={{ borderTop: '1px solid rgba(255,107,0,0.2)' }}>
                  <span>Total</span>
                  <span style={{ color: '#FF6B00' }}>₹{totalPrice()}</span>
                </div>
              </div>
              <p className="text-xs mt-3" style={{ color: 'rgba(255,255,255,0.35)' }}>
                * Fabric cost, if any, will be added separately. Pay after service completion.
              </p>
            </div>

            {/* Payment method */}
            <div className="rounded-2xl p-4 mb-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xl">💳</span>
                  <div>
                    <p className="text-sm font-semibold">Pay after service</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>UPI · Card · Net Banking</p>
                  </div>
                </div>
                <ChevronRight size={16} style={{ color: 'rgba(255,255,255,0.3)' }} />
              </div>
            </div>

            <button onClick={nextStep}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base font-bold">
              <Search size={18} />
              Find Me a Tailor Now
            </button>
          </div>
        )}

        {/* ── STEP 6: MATCHING ── */}
        {step === 6 && (
          <div className="text-center max-w-lg mx-auto py-8">
            {searching && !found && (
              <>
                {/* Searching animation */}
                <div className="relative w-48 h-48 mx-auto mb-8">
                  <div className="absolute inset-0 rounded-full border-2 animate-ping"
                       style={{ borderColor: 'rgba(255,107,0,0.2)' }}></div>
                  <div className="absolute inset-4 rounded-full border-2 animate-ping"
                       style={{ borderColor: 'rgba(255,107,0,0.3)', animationDelay: '0.3s' }}></div>
                  <div className="absolute inset-8 rounded-full border-2 animate-ping"
                       style={{ borderColor: 'rgba(255,107,0,0.4)', animationDelay: '0.6s' }}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full flex items-center justify-center text-4xl"
                         style={{ background: 'rgba(255,107,0,0.15)', border: '2px solid rgba(255,107,0,0.3)' }}>
                      🔍
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-black mb-3">Finding Your Tailor...</h2>
                <p className="mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Broadcasting request to nearby tailors
                </p>

                <div className="progress-bar mb-2 mx-auto max-w-xs">
                  <div className="progress-fill" style={{ width: `${searchProgress}%` }}></div>
                </div>

                <div className="flex justify-center gap-6 text-center mt-6">
                  <div>
                    <p className="text-2xl font-black" style={{ color: '#FF6B00' }}>{tailorsNotified}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Tailors Notified</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black" style={{ color: '#10B981' }}>3 km</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Search Radius</p>
                  </div>
                </div>

                <p className="text-xs mt-6" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  The first tailor to accept gets assigned to you
                </p>
              </>
            )}

            {found && booking.assignedTailor && (
              <>
                {/* Tailor Found! */}
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl animate-bounce"
                     style={{ background: 'rgba(16,185,129,0.15)', border: '2px solid rgba(16,185,129,0.3)' }}>
                  ✅
                </div>

                <h2 className="text-2xl font-black mb-1 gradient-text-green">Tailor Found!</h2>
                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {booking.assignedTailor.name} has accepted your request
                </p>

                <div className="rounded-2xl p-6 mb-6 text-left"
                     style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative">
                      <span className="text-4xl">{booking.assignedTailor.img}</span>
                      <div className="absolute bottom-0 right-0 online-dot" style={{ width: 12, height: 12 }}></div>
                    </div>
                    <div>
                      <p className="font-black text-lg">{booking.assignedTailor.name}</p>
                      <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{booking.assignedTailor.specialty}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-xs" style={{ color: '#F59E0B' }}>⭐ {booking.assignedTailor.rating}</span>
                        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>({booking.assignedTailor.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: '📍', label: 'Distance', value: booking.assignedTailor.dist },
                      { icon: '🕐', label: 'ETA', value: booking.assignedTailor.eta },
                      { icon: '💰', label: 'Charge', value: `₹${totalPrice()}` },
                    ].map(info => (
                      <div key={info.label} className="text-center p-3 rounded-xl"
                           style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <span className="text-xl block mb-1">{info.icon}</span>
                        <p className="text-sm font-bold">{info.value}</p>
                        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{info.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mb-4">
                  <Link href="/tracking"
                        className="btn-primary flex-1 flex items-center justify-center gap-2 py-3 font-bold">
                    <MapPin size={16} />
                    Track Live
                  </Link>
                  <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
                          style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', color: '#10B981' }}>
                    <Phone size={16} />
                    Call
                  </button>
                </div>

                <Link href="/customer/dashboard"
                      className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  View in Dashboard →
                </Link>
              </>
            )}
          </div>
        )}

        {/* Navigation Buttons */}
        {step < 6 && (
          <div className="flex items-center justify-between mt-10 pt-6"
               style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <button onClick={prevStep}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all"
                    style={{ background: 'rgba(255,255,255,0.05)', color: step === 1 ? 'rgba(255,255,255,0.3)' : 'white' }}
                    disabled={step === 1}>
              <ArrowLeft size={16} /> Back
            </button>

            {step < 5 ? (
              <button onClick={nextStep} disabled={!canNext()}
                      className="btn-primary flex items-center gap-2 px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed">
                Continue <ArrowRight size={16} />
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}
