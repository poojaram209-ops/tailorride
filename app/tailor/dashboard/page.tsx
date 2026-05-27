'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Home, Package, TrendingUp, Star, User, LogOut, Bell, MapPin,
  Scissors, Clock, CheckCircle, X, Phone, ArrowRight, Zap,
  Battery, Wifi, ChevronRight, BarChart3, Calendar, DollarSign,
  Toggle, AlertCircle, Truck, RefreshCw
} from 'lucide-react'

const PAST_ORDERS = [
  { id: '#TR-08341', service: 'Pant Alteration',  customer: 'Ananya S.',   area: 'Andheri West', amount: 199, date: 'Today 11:30 AM',    rating: 5   },
  { id: '#TR-08219', service: 'Blouse Stitching',  customer: 'Meera P.',    area: 'Juhu',          amount: 549, date: 'Today 9:00 AM',     rating: 5   },
  { id: '#TR-07892', service: 'Measurements',      customer: 'Rohit V.',    area: 'Bandra',        amount: 149, date: 'Yesterday 4:30 PM', rating: 4   },
  { id: '#TR-07105', service: 'Suit Alteration',   customer: 'Suresh M.',   area: 'Andheri East',  amount: 399, date: 'Yesterday 2:00 PM', rating: 5   },
  { id: '#TR-06890', service: 'Kids\' Dress',      customer: 'Priya K.',    area: 'Goregaon',      amount: 349, date: 'May 24',            rating: null},
]

interface IncomingRequest {
  id: string
  service: string
  subService: string
  area: string
  distance: string
  estimated: number
  notes: string
  urgency: string
}

const MOCK_REQUESTS: IncomingRequest[] = [
  { id: 'REQ001', service: 'Alterations', subService: 'Pant Alteration', area: 'Andheri West', distance: '1.2 km', estimated: 199, notes: 'Tight around waist, needs loosening', urgency: 'standard' },
  { id: 'REQ002', service: 'Measurements', subService: 'New Measurement', area: 'Juhu', distance: '2.4 km', estimated: 149, notes: '', urgency: 'express' },
  { id: 'REQ003', service: 'Stitching', subService: "Women's Clothing", area: 'Bandra West', distance: '3.1 km', estimated: 549, notes: 'Blouse stitching, fabric provided', urgency: 'standard' },
]

type NavSection = 'home' | 'orders' | 'earnings' | 'ratings' | 'profile'

export default function TailorDashboard() {
  const [online, setOnline] = useState(false)
  const [nav, setNav] = useState<NavSection>('home')
  const [incomingReq, setIncomingReq] = useState<IncomingRequest | null>(null)
  const [countdown, setCountdown] = useState(30)
  const [accepted, setAccepted] = useState(false)
  const [reqQueue, setReqQueue] = useState<IncomingRequest[]>([])
  const [totalEarnings, setTotalEarnings] = useState(1248)
  const [todayOrders, setTodayOrders] = useState(2)
  const [acceptedOrder, setAcceptedOrder] = useState<IncomingRequest | null>(null)
  const reqIndexRef = useRef(0)

  // Simulate incoming requests when online
  useEffect(() => {
    if (!online) { setIncomingReq(null); return }

    const timer = setTimeout(() => {
      setIncomingReq(MOCK_REQUESTS[reqIndexRef.current % MOCK_REQUESTS.length])
      setCountdown(30)
      setAccepted(false)
    }, 4000)

    return () => clearTimeout(timer)
  }, [online])

  // Countdown timer for incoming request
  useEffect(() => {
    if (!incomingReq || accepted) return
    if (countdown <= 0) {
      setIncomingReq(null)
      // Next request after 8 seconds
      setTimeout(() => {
        if (online) {
          reqIndexRef.current++
          setIncomingReq(MOCK_REQUESTS[reqIndexRef.current % MOCK_REQUESTS.length])
          setCountdown(30)
        }
      }, 8000)
      return
    }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown, incomingReq, accepted, online])

  const handleAccept = () => {
    if (!incomingReq) return
    setAccepted(true)
    setAcceptedOrder(incomingReq)
    setTodayOrders(n => n + 1)
    setTotalEarnings(e => e + incomingReq.estimated)
    setIncomingReq(null)
  }

  const handleReject = () => {
    reqIndexRef.current++
    setIncomingReq(null)
    setTimeout(() => {
      if (online) {
        setIncomingReq(MOCK_REQUESTS[reqIndexRef.current % MOCK_REQUESTS.length])
        setCountdown(30)
        setAccepted(false)
      }
    }, 5000)
  }

  const weekEarnings = [320, 480, 560, 640, 880, 420, totalEarnings % 900 + 300]
  const maxEarning = Math.max(...weekEarnings)

  return (
    <div style={{ background: '#0A0F1E', minHeight: '100vh', color: '#fff' }} className="flex">

      {/* ── INCOMING REQUEST OVERLAY ── */}
      {incomingReq && !accepted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
             style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(6px)' }}>
          <div className="w-full max-w-sm rounded-3xl overflow-hidden"
               style={{ background: '#111827', border: '2px solid rgba(255,107,0,0.4)', boxShadow: '0 0 60px rgba(255,107,0,0.2)' }}>

            {/* Countdown bar */}
            <div className="h-1.5" style={{ background: '#1E293B' }}>
              <div className="h-full transition-all"
                   style={{
                     width: `${(countdown / 30) * 100}%`,
                     background: countdown > 15 ? '#10B981' : countdown > 8 ? '#F59E0B' : '#EF4444',
                     transition: 'width 1s linear'
                   }}></div>
            </div>

            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Zap size={18} style={{ color: '#FF6B00' }} />
                  <span className="font-bold text-sm" style={{ color: '#FF6B00' }}>New Request!</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-3xl font-black" style={{ color: countdown > 15 ? '#10B981' : '#EF4444' }}>
                    {countdown}
                  </div>
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>sec</span>
                </div>
              </div>

              {/* Ring animation */}
              <div className="flex justify-center mb-5">
                <div className="relative w-24 h-24">
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle cx="48" cy="48" r="44" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                    <circle cx="48" cy="48" r="44" fill="none" stroke="#FF6B00" strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray={`${2 * Math.PI * 44}`}
                            strokeDashoffset={`${2 * Math.PI * 44 * (1 - countdown / 30)}`}
                            style={{ transition: 'stroke-dashoffset 1s linear' }} />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl">
                      {incomingReq.service === 'Alterations' ? '✂️' :
                       incomingReq.service === 'Measurements' ? '📐' : '🧵'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Request details */}
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm py-2"
                     style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.4)' }}>Service</span>
                  <span className="font-semibold">{incomingReq.subService}</span>
                </div>
                <div className="flex justify-between text-sm py-2"
                     style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.4)' }}>Customer Area</span>
                  <span className="font-semibold">📍 {incomingReq.area}</span>
                </div>
                <div className="flex justify-between text-sm py-2"
                     style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.4)' }}>Distance</span>
                  <span className="font-semibold">{incomingReq.distance} away</span>
                </div>
                <div className="flex justify-between text-sm py-2"
                     style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.4)' }}>You Earn</span>
                  <span className="font-bold text-lg" style={{ color: '#10B981' }}>₹{incomingReq.estimated}</span>
                </div>
                {incomingReq.urgency === 'express' && (
                  <div className="flex justify-between text-sm py-2">
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>Type</span>
                    <span className="font-semibold text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(255,107,0,0.15)', color: '#FF6B00' }}>⚡ Express</span>
                  </div>
                )}
                {incomingReq.notes && (
                  <div className="p-3 rounded-xl text-sm" style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <p className="text-xs font-medium mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>Customer Note:</p>
                    <p style={{ color: 'rgba(255,255,255,0.7)' }}>{incomingReq.notes}</p>
                  </div>
                )}
              </div>

              {/* Accept / Reject */}
              <div className="flex gap-3">
                <button onClick={handleReject}
                        className="flex-1 py-3 rounded-2xl font-bold text-sm transition-all hover:bg-red-900/30"
                        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444' }}>
                  <X size={16} className="inline mr-1" /> Reject
                </button>
                <button onClick={handleAccept}
                        className="flex-2 py-3 px-6 rounded-2xl font-bold text-sm transition-all hover:scale-105"
                        style={{ background: 'linear-gradient(135deg,#10B981,#34D399)', color: 'white', flex: 2 }}>
                  <CheckCircle size={16} className="inline mr-1" /> Accept Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SIDEBAR ── */}
      <aside className="w-64 flex-shrink-0 hidden md:flex flex-col sticky top-0 h-screen"
             style={{ background: '#0F172A', borderRight: '1px solid rgba(255,255,255,0.06)' }}>

        <div className="p-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg,#FF6B00,#FF8C00)' }}>✂</div>
            <span className="font-bold">Tailor<span style={{ color: '#FF6B00' }}>Ride</span></span>
          </Link>
          <div className="mt-2 text-xs px-2 py-1 rounded-full inline-block"
               style={{ background: 'rgba(255,107,0,0.15)', color: '#FF6B00' }}>
            Tailor Partner
          </div>
        </div>

        {/* Tailor profile */}
        <div className="p-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                   style={{ background: 'rgba(255,255,255,0.05)' }}>👨</div>
              {online && <div className="absolute bottom-0 right-0 online-dot" style={{ width: 12, height: 12 }}></div>}
            </div>
            <div>
              <p className="font-bold text-sm">Rajesh Kumar</p>
              <div className="flex items-center gap-1">
                <span className="text-xs" style={{ color: '#F59E0B' }}>⭐ 4.9</span>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>(234 reviews)</span>
              </div>
            </div>
          </div>

          {/* Online/Offline Toggle */}
          <button onClick={() => setOnline(!online)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-sm transition-all"
                  style={{
                    background: online ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)',
                    border: online ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(255,255,255,0.1)',
                    color: online ? '#10B981' : 'rgba(255,255,255,0.5)',
                  }}>
            <div className="flex items-center gap-2">
              {online && <div className="online-dot" style={{ width: 10, height: 10 }}></div>}
              {online ? 'Online – Accepting Orders' : 'Offline'}
            </div>
            <div className="w-10 h-6 rounded-full relative transition-all"
                 style={{ background: online ? '#10B981' : 'rgba(255,255,255,0.15)' }}>
              <div className="absolute w-4 h-4 bg-white rounded-full top-1 transition-all"
                   style={{ left: online ? '22px' : '4px' }}></div>
            </div>
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {[
            { id: 'home',     icon: Home,      label: 'Dashboard'     },
            { id: 'orders',   icon: Package,   label: 'Order History' },
            { id: 'earnings', icon: TrendingUp, label: 'Earnings'     },
            { id: 'ratings',  icon: Star,      label: 'Ratings'       },
            { id: 'profile',  icon: User,      label: 'My Profile'    },
          ].map(item => (
            <button key={item.id}
                    onClick={() => setNav(item.id as NavSection)}
                    className={`nav-item w-full ${nav === item.id ? 'active' : ''}`}>
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 pb-5">
          <Link href="/" className="nav-item w-full"><LogOut size={18} /> Logout</Link>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4"
                 style={{ background: '#0A0F1E', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <h1 className="font-black text-lg">
            {nav === 'home'     ? 'Tailor Dashboard'
             : nav === 'orders' ? 'Order History'
             : nav === 'earnings' ? 'Earnings'
             : nav === 'ratings' ? 'Ratings & Reviews'
             : 'My Profile'}
          </h1>
          <div className="flex items-center gap-3">
            {online && (
              <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full"
                   style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="online-dot" style={{ width: 8, height: 8 }}></div>
                Online · Receiving Orders
              </div>
            )}
            <Bell size={20} style={{ color: 'rgba(255,255,255,0.5)' }} />
          </div>
        </header>

        <main className="flex-1 p-6">

          {/* ── DASHBOARD HOME ── */}
          {nav === 'home' && (
            <div>
              {/* Go Online prompt if offline */}
              {!online && (
                <div className="rounded-2xl p-6 mb-6 text-center"
                     style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)' }}>
                  <p className="text-4xl mb-3">😴</p>
                  <h3 className="text-lg font-bold mb-2">You're Currently Offline</h3>
                  <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    Go online to start receiving booking requests from nearby customers.
                  </p>
                  <button onClick={() => setOnline(true)}
                          className="btn-primary inline-flex items-center gap-2 px-6 py-3">
                    <Zap size={16} /> Go Online Now
                  </button>
                </div>
              )}

              {/* Active order */}
              {acceptedOrder && (
                <div className="rounded-2xl p-5 mb-6"
                     style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)' }}>
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                           style={{ background: 'rgba(16,185,129,0.2)' }}>
                        <Truck size={18} style={{ color: '#10B981' }} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="online-dot" style={{ width: 8, height: 8 }}></div>
                          <p className="text-sm font-bold" style={{ color: '#10B981' }}>Active Order</p>
                        </div>
                        <p className="font-bold">{acceptedOrder.subService}</p>
                        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>📍 {acceptedOrder.area} · ₹{acceptedOrder.estimated}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium"
                              style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.3)' }}>
                        <Phone size={14} /> Call Customer
                      </button>
                      <button onClick={() => setAcceptedOrder(null)}
                              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium"
                              style={{ background: 'rgba(16,185,129,0.8)', color: 'white' }}>
                        <CheckCircle size={14} /> Mark Complete
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Today's Earnings",  value: `₹${totalEarnings > 1248 ? totalEarnings - 1248 : 748}`, icon: DollarSign,   color: '#FF6B00' },
                  { label: "Today's Orders",    value: todayOrders,              icon: Package,      color: '#10B981' },
                  { label: 'Total Earnings',    value: `₹${totalEarnings.toLocaleString()}`, icon: TrendingUp, color: '#A78BFA' },
                  { label: 'Avg Rating',        value: '4.9 ⭐',                icon: Star,         color: '#F59E0B' },
                ].map(s => (
                  <div key={s.label} className="rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <s.icon size={20} style={{ color: s.color }} className="mb-3" />
                    <p className="text-2xl font-black mb-1">{s.value}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Weekly earnings chart */}
              <div className="rounded-2xl p-6 mb-6"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold">Weekly Earnings</h3>
                  <span className="text-sm font-bold" style={{ color: '#10B981' }}>+18% vs last week</span>
                </div>
                <div className="flex items-end gap-2 h-32">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'].map((day, i) => (
                    <div key={day} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full rounded-t-lg transition-all hover:opacity-80"
                           style={{
                             height: `${(weekEarnings[i] / maxEarning) * 100}%`,
                             background: i === 6 ? 'linear-gradient(180deg,#FF6B00,#FF8C00)' : 'rgba(255,255,255,0.1)',
                             minHeight: 8
                           }}>
                      </div>
                      <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent activity */}
              <h3 className="font-bold mb-4">Today's Orders</h3>
              <div className="space-y-3">
                {PAST_ORDERS.slice(0, 3).map(o => (
                  <div key={o.id} className="flex items-center gap-4 p-4 rounded-2xl"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="text-2xl">✅</div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{o.service}</p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{o.customer} · {o.area}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₹{o.amount}</p>
                      {o.rating && <p className="text-xs" style={{ color: '#F59E0B' }}>{'★'.repeat(o.rating)}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── ORDERS ── */}
          {nav === 'orders' && (
            <div>
              <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Service</th>
                      <th>Customer</th>
                      <th>Area</th>
                      <th>Date</th>
                      <th>Earned</th>
                      <th>Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PAST_ORDERS.map(o => (
                      <tr key={o.id}>
                        <td className="text-xs font-mono" style={{ color: '#FF6B00' }}>{o.id}</td>
                        <td className="text-sm">{o.service}</td>
                        <td className="text-sm">{o.customer}</td>
                        <td className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{o.area}</td>
                        <td className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{o.date}</td>
                        <td className="font-bold" style={{ color: '#10B981' }}>₹{o.amount}</td>
                        <td>{o.rating ? <span style={{ color: '#F59E0B' }}>{'★'.repeat(o.rating)}</span> : <span style={{ color: 'rgba(255,255,255,0.2)' }}>Pending</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── EARNINGS ── */}
          {nav === 'earnings' && (
            <div>
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                {[
                  { label: 'This Week',  value: `₹${weekEarnings.reduce((a, b) => a + b, 0).toLocaleString()}`, color: '#FF6B00' },
                  { label: 'This Month', value: '₹18,940',  color: '#10B981' },
                  { label: 'Pending',    value: '₹0',       color: '#F59E0B' },
                ].map(c => (
                  <div key={c.label} className="rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <p className="text-xs mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{c.label}</p>
                    <p className="text-3xl font-black" style={{ color: c.color }}>{c.value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl p-5 mb-5"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 className="font-bold mb-4">Withdrawal</h3>
                <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>Available balance: <strong style={{ color: '#10B981' }}>₹18,940</strong></p>
                <div className="flex gap-3">
                  <button className="btn-primary flex-1 py-3 text-sm font-bold">Request Payout</button>
                  <button className="px-5 py-3 rounded-xl text-sm font-medium transition-colors"
                          style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>
                    Statement
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── RATINGS ── */}
          {nav === 'ratings' && (
            <div>
              <div className="flex items-center gap-6 p-6 rounded-2xl mb-6"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-center">
                  <p className="text-5xl font-black" style={{ color: '#FF6B00' }}>4.9</p>
                  <div className="stars text-xl">★★★★★</div>
                  <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>234 reviews</p>
                </div>
                <div className="flex-1">
                  {[5, 4, 3, 2, 1].map(s => (
                    <div key={s} className="flex items-center gap-3 mb-2">
                      <span className="text-xs w-4 text-right">{s}</span>
                      <Star size={12} style={{ color: '#F59E0B' }} />
                      <div className="flex-1 progress-bar">
                        <div className="progress-fill" style={{ width: s === 5 ? '88%' : s === 4 ? '9%' : '3%' }}></div>
                      </div>
                      <span className="text-xs w-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
                        {s === 5 ? '206' : s === 4 ? '21' : '7'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="font-bold mb-4">Recent Reviews</h3>
              <div className="space-y-4">
                {[
                  { name: 'Ananya S.', rating: 5, text: 'Amazing work! Rajesh is very professional and did the alteration perfectly.', service: 'Pant Alteration' },
                  { name: 'Meera P.',  rating: 5, text: 'Very skilled tailor. The blouse stitching was exactly as I described.', service: 'Blouse Stitching' },
                  { name: 'Rohit V.',  rating: 4, text: 'Good work, arrived on time. Measurements were accurate.', service: 'Measurements' },
                ].map(r => (
                  <div key={r.name} className="p-5 rounded-2xl"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">👤</span>
                        <div>
                          <p className="text-sm font-bold">{r.name}</p>
                          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{r.service}</p>
                        </div>
                      </div>
                      <div className="stars text-sm">{'★'.repeat(r.rating)}</div>
                    </div>
                    <p className="text-sm italic" style={{ color: 'rgba(255,255,255,0.6)' }}>"{r.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── PROFILE ── */}
          {nav === 'profile' && (
            <div className="max-w-lg">
              <div className="rounded-2xl p-6 mb-5"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-4 mb-5">
                  <div className="text-5xl">👨</div>
                  <div>
                    <p className="text-xl font-black">Rajesh Kumar</p>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>Partner since March 2023</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ background: 'rgba(255,107,0,0.15)', color: '#FF6B00' }}>Top Rated</span>
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981' }}>KYC Verified</span>
                    </div>
                  </div>
                </div>
                {[
                  { label: 'Mobile', value: '+91 98765 43210' },
                  { label: 'Email',  value: 'rajesh.kumar@email.com' },
                  { label: 'City',   value: 'Mumbai, Maharashtra' },
                  { label: 'Experience', value: '8 years' },
                  { label: 'Specialization', value: 'Alterations & Men\'s Wear' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-3 text-sm"
                       style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl p-5"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 className="font-bold mb-4">Availability Settings</h3>
                {[
                  { day: 'Monday–Friday', time: '9 AM – 7 PM', active: true },
                  { day: 'Saturday',      time: '10 AM – 5 PM', active: true },
                  { day: 'Sunday',        time: 'Off',           active: false },
                ].map(a => (
                  <div key={a.day} className="flex items-center justify-between py-3"
                       style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <div>
                      <p className="text-sm font-medium">{a.day}</p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{a.time}</p>
                    </div>
                    <div className="w-10 h-6 rounded-full relative cursor-pointer"
                         style={{ background: a.active ? '#10B981' : 'rgba(255,255,255,0.15)' }}>
                      <div className="absolute w-4 h-4 bg-white rounded-full top-1"
                           style={{ left: a.active ? '22px' : '4px' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden glass-dark"
           style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex">
          {[
            { id: 'home',     icon: Home,      label: 'Home'    },
            { id: 'orders',   icon: Package,   label: 'Orders'  },
            { id: 'earnings', icon: TrendingUp, label: 'Earn'   },
            { id: 'profile',  icon: User,      label: 'Profile' },
          ].map(item => (
            <button key={item.id}
                    onClick={() => setNav(item.id as NavSection)}
                    className="flex-1 flex flex-col items-center py-3 text-xs gap-1"
                    style={{ color: nav === item.id ? '#FF6B00' : 'rgba(255,255,255,0.35)' }}>
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
