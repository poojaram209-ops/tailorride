'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Phone, MessageCircle, Star, MapPin, Clock, ChevronRight, X, CheckCircle, Navigation } from 'lucide-react'

const STATUS_STEPS = [
  { id: 'assigned',    label: 'Tailor Assigned',         icon: '✅', done: true,    active: false },
  { id: 'onway',       label: 'Tailor On The Way',        icon: '🛵', done: true,    active: false },
  { id: 'arrived',     label: 'Tailor Arrived',           icon: '🔔', done: false,   active: true  },
  { id: 'started',     label: 'Measurement Started',      icon: '📐', done: false,   active: false },
  { id: 'completed',   label: 'Measurement Completed',    icon: '✂️', done: false,   active: false },
  { id: 'stitching',   label: 'Stitching In Progress',    icon: '🧵', done: false,   active: false },
  { id: 'ready',       label: 'Ready / Delivered',        icon: '🎉', done: false,   active: false },
  { id: 'payment',     label: 'Payment & Review',         icon: '💳', done: false,   active: false },
]

const TAILOR = {
  name: 'Rajesh Kumar',
  img: '👨',
  rating: 4.9,
  reviews: 234,
  phone: '+91 98765 43210',
  vehicle: 'Honda Activa • MH-02-AB-1234',
  specialty: 'Measurements & Alterations',
  totalOrders: 1240,
}

export default function TrackingPage() {
  const [statusIndex, setStatusIndex] = useState(2)
  const [eta, setEta] = useState(8)
  const [progress, setProgress] = useState(65)
  const [showRating, setShowRating] = useState(false)
  const [selectedRating, setSelectedRating] = useState(0)
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'tailor', text: 'Hi! I\'m on my way. Will be there in about 8 minutes.' },
    { from: 'customer', text: 'Great, I\'ll be at the gate.' },
  ])
  const [newMsg, setNewMsg] = useState('')
  const [tailorPos, setTailorPos] = useState({ x: 25, y: 70 })

  // Simulate tailor moving
  useEffect(() => {
    const moveTimer = setInterval(() => {
      setTailorPos(pos => {
        const newX = Math.min(pos.x + 0.8, 50)
        const newY = Math.max(pos.y - 0.5, 50)
        return { x: newX, y: newY }
      })
      setProgress(p => Math.min(p + 0.5, 100))
      setEta(e => Math.max(e - 0.05, 0))
    }, 300)

    return () => clearInterval(moveTimer)
  }, [])

  // Tailor arrives after ~6 seconds
  useEffect(() => {
    const arriveTimer = setTimeout(() => {
      setStatusIndex(3)
    }, 6000)
    return () => clearTimeout(arriveTimer)
  }, [])

  const sendMessage = () => {
    if (!newMsg.trim()) return
    setMessages(m => [...m, { from: 'customer', text: newMsg }])
    setNewMsg('')
    setTimeout(() => {
      setMessages(m => [...m, { from: 'tailor', text: 'Got it! Almost there.' }])
    }, 1500)
  }

  const currentStatus = STATUS_STEPS[statusIndex]

  return (
    <div style={{ background: '#0A0F1E', minHeight: '100vh', color: '#fff' }}>

      {/* Header */}
      <div className="sticky top-0 z-30 glass-dark"
           style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-custom flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <Link href="/book" className="p-2 rounded-xl hover:bg-white/5 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <p className="font-bold">Live Tracking</p>
              <div className="flex items-center gap-1.5">
                <div className="online-dot" style={{ width: 8, height: 8 }}></div>
                <p className="text-xs" style={{ color: '#10B981' }}>{currentStatus.label}</p>
              </div>
            </div>
          </div>
          <button onClick={() => setChatOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
                  style={{ background: 'rgba(255,107,0,0.15)', border: '1px solid rgba(255,107,0,0.3)', color: '#FF6B00' }}>
            <MessageCircle size={16} />
            <span className="hidden sm:inline">Chat</span>
          </button>
        </div>
      </div>

      <div className="container-custom py-6">
        <div className="grid lg:grid-cols-3 gap-6">

          {/* LEFT – Map */}
          <div className="lg:col-span-2">

            {/* Map Area */}
            <div className="rounded-3xl overflow-hidden relative mb-5"
                 style={{ height: '380px', background: '#0F172A', border: '1px solid rgba(255,255,255,0.08)' }}>
              {/* Grid */}
              <div className="absolute inset-0"
                   style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
              </div>
              {/* Roads */}
              <div className="absolute" style={{ top: '50%', left: 0, right: 0, height: '3px', background: 'rgba(255,255,255,0.07)' }}></div>
              <div className="absolute" style={{ left: '40%', top: 0, bottom: 0, width: '3px', background: 'rgba(255,255,255,0.07)' }}></div>
              <div className="absolute" style={{ top: '30%', left: 0, right: 0, height: '2px', background: 'rgba(255,255,255,0.04)' }}></div>
              <div className="absolute" style={{ left: '65%', top: 0, bottom: 0, width: '2px', background: 'rgba(255,255,255,0.04)' }}></div>

              {/* Route path */}
              <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.4 }}>
                <path d={`M ${tailorPos.x}% ${tailorPos.y}% Q 45% 55% 50% 50%`}
                      fill="none" stroke="#FF6B00" strokeWidth="3" strokeDasharray="8 5" />
              </svg>

              {/* Tailor marker */}
              <div className="absolute transition-all duration-300"
                   style={{ left: `${tailorPos.x}%`, top: `${tailorPos.y}%`, transform: 'translate(-50%, -50%)' }}>
                <div className="relative">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl border-3"
                       style={{ background: '#FF6B00', border: '3px solid white', boxShadow: '0 4px 20px rgba(255,107,0,0.5)' }}>
                    🛵
                  </div>
                  <div className="absolute inset-0 rounded-full animate-ping"
                       style={{ background: 'rgba(255,107,0,0.3)', zIndex: -1 }}></div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap"
                       style={{ background: '#FF6B00', color: 'white' }}>
                    {TAILOR.name.split(' ')[0]}
                  </div>
                </div>
              </div>

              {/* Customer (destination) marker */}
              <div className="absolute" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                       style={{ background: '#10B981', border: '3px solid white', boxShadow: '0 4px 20px rgba(16,185,129,0.5)' }}>
                    🏠
                  </div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold px-2 py-1 rounded-xl whitespace-nowrap"
                       style={{ background: '#10B981', color: 'white' }}>You</div>
                </div>
              </div>

              {/* ETA overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass rounded-2xl p-4 flex items-center gap-4"
                     style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div>
                    <p className="text-3xl font-black">{Math.max(0, Math.ceil(eta))} <span className="text-base font-normal" style={{ color: 'rgba(255,255,255,0.5)' }}>min</span></p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>ETA to your door</p>
                  </div>
                  <div className="flex-1">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="flex justify-between text-xs mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>
                      <span>0.4 km remaining</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                  </div>
                  <button className="p-2 rounded-xl" style={{ background: 'rgba(255,107,0,0.15)', color: '#FF6B00' }}>
                    <Navigation size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Tailor Info Card */}
            <div className="rounded-2xl p-5"
                 style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <span className="text-4xl">{TAILOR.img}</span>
                  <div className="absolute bottom-0 right-0 online-dot" style={{ width: 12, height: 12 }}></div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-lg">{TAILOR.name}</p>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{TAILOR.specialty}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs" style={{ color: '#F59E0B' }}>⭐ {TAILOR.rating} ({TAILOR.reviews})</span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{TAILOR.totalOrders} orders</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a href={`tel:${TAILOR.phone}`}
                     className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                     style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', color: '#10B981' }}>
                    <Phone size={16} />
                  </a>
                  <button onClick={() => setChatOpen(true)}
                          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                          style={{ background: 'rgba(255,107,0,0.15)', border: '1px solid rgba(255,107,0,0.3)', color: '#FF6B00' }}>
                    <MessageCircle size={16} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                <span>🛵</span>
                <span>{TAILOR.vehicle}</span>
              </div>
            </div>
          </div>

          {/* RIGHT – Status Timeline */}
          <div>
            <div className="rounded-2xl p-5 mb-5"
                 style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="font-bold mb-5">Order Status</h3>
              <div className="space-y-1">
                {STATUS_STEPS.map((s, i) => (
                  <div key={s.id} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0"
                           style={{
                             background: i < statusIndex ? 'rgba(16,185,129,0.2)' : i === statusIndex ? 'rgba(255,107,0,0.2)' : 'rgba(255,255,255,0.05)',
                             border: i < statusIndex ? '1px solid rgba(16,185,129,0.4)' : i === statusIndex ? '1px solid rgba(255,107,0,0.4)' : '1px solid rgba(255,255,255,0.08)',
                           }}>
                        {i < statusIndex ? <CheckCircle size={14} style={{ color: '#10B981' }} /> :
                         i === statusIndex ? <div className="online-dot" style={{ width: 8, height: 8 }}></div> :
                         <span style={{ fontSize: 12 }}>{s.icon}</span>}
                      </div>
                      {i < STATUS_STEPS.length - 1 && (
                        <div className="w-0.5 h-6 my-1"
                             style={{ background: i < statusIndex ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.06)' }}>
                        </div>
                      )}
                    </div>
                    <div className="pt-1">
                      <p className="text-sm font-medium" style={{
                        color: i < statusIndex ? '#10B981' : i === statusIndex ? '#FF6B00' : 'rgba(255,255,255,0.3)'
                      }}>
                        {s.label}
                      </p>
                      {i === statusIndex && (
                        <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>Current status</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order details */}
            <div className="rounded-2xl p-5 mb-5"
                 style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="font-bold mb-4">Order Details</h3>
              {[
                { label: 'Order ID',   value: '#TR-2024-08341' },
                { label: 'Service',    value: '✂️ Alteration' },
                { label: 'Amount',     value: '₹199' },
                { label: 'Payment',    value: 'After Service' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-2 text-sm"
                     style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>

            {/* Safety info */}
            <div className="rounded-2xl p-4"
                 style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
              <p className="text-xs font-semibold mb-2" style={{ color: '#3B82F6' }}>🛡️ Your Safety</p>
              <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {TAILOR.name} is KYC verified & background checked. Share your live location with family. Emergency: 112
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── CHAT OVERLAY ── */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
             style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl flex flex-col"
               style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', maxHeight: '80vh' }}>
            <div className="flex items-center justify-between p-5"
                 style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{TAILOR.img}</span>
                <div>
                  <p className="font-bold">{TAILOR.name}</p>
                  <p className="text-xs" style={{ color: '#10B981' }}>Online</p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="p-2 rounded-xl hover:bg-white/5">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'customer' ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-xs px-4 py-2.5 rounded-2xl text-sm"
                       style={{
                         background: m.from === 'customer' ? '#FF6B00' : 'rgba(255,255,255,0.08)',
                         color: 'white',
                         borderRadius: m.from === 'customer' ? '20px 20px 4px 20px' : '20px 20px 20px 4px'
                       }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 flex gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <input
                className="input-field flex-1"
                placeholder="Type a message..."
                value={newMsg}
                onChange={e => setNewMsg(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
              />
              <button onClick={sendMessage} className="btn-primary px-5 py-3">Send</button>
            </div>
          </div>
        </div>
      )}

      {/* Rating Modal (shown when complete) */}
      {showRating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
             style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full max-w-sm rounded-3xl p-8 text-center"
               style={{ background: '#111827', border: '1px solid rgba(255,107,0,0.2)' }}>
            <span className="text-5xl block mb-4">🎉</span>
            <h3 className="text-xl font-black mb-2">Service Completed!</h3>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>Rate your experience with {TAILOR.name}</p>
            <div className="flex justify-center gap-2 mb-6">
              {[1,2,3,4,5].map(s => (
                <button key={s} onClick={() => setSelectedRating(s)}
                        className="text-4xl transition-transform hover:scale-110"
                        style={{ color: s <= selectedRating ? '#F59E0B' : 'rgba(255,255,255,0.2)' }}>
                  ★
                </button>
              ))}
            </div>
            <button className="btn-primary w-full py-3 font-bold"
                    onClick={() => setShowRating(false)}>
              Submit Rating
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
