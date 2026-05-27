'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Scissors, MapPin, Clock, Star, ChevronRight, Bell, Search,
  Home, Package, CreditCard, Heart, User, LogOut, Download,
  ArrowRight, RefreshCw, Plus, X, CheckCircle, Truck
} from 'lucide-react'

const ORDERS = [
  { id: '#TR-2024-08341', service: 'Pant Alteration', tailor: 'Rajesh Kumar', date: 'Today, 2:30 PM',   status: 'active',    amount: 199, rating: null },
  { id: '#TR-2024-07892', service: 'Blouse Stitching', tailor: 'Priya Sharma',  date: 'May 24, 2024',   status: 'completed', amount: 549, rating: 5    },
  { id: '#TR-2024-07105', service: 'Suit Alteration',  tailor: 'Arjun Mehta',   date: 'May 18, 2024',   status: 'completed', amount: 399, rating: 4    },
  { id: '#TR-2024-06234', service: 'Measurements',     tailor: 'Mohammed Iqbal', date: 'May 10, 2024',   status: 'completed', amount: 149, rating: 5    },
  { id: '#TR-2024-05891', service: 'Kids\' Dress',     tailor: 'Sunita Devi',   date: 'May 5, 2024',    status: 'cancelled', amount: 349, rating: null },
]

const FAVOURITE_TAILORS = [
  { name: 'Rajesh Kumar',   img: '👨',  rating: 4.9, specialty: 'Alterations',  lastBooked: '2 days ago' },
  { name: 'Priya Sharma',   img: '👩',  rating: 4.8, specialty: 'Bridal Wear',  lastBooked: '1 week ago' },
  { name: 'Mohammed Iqbal', img: '👨‍🦱', rating: 4.9, specialty: 'Stitching',    lastBooked: '2 weeks ago'},
]

type NavSection = 'home' | 'orders' | 'payments' | 'favourites' | 'profile'

export default function CustomerDashboard() {
  const [nav, setNav] = useState<NavSection>('home')
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const stats = [
    { label: 'Total Orders',    value: '24',    icon: Package,    color: '#FF6B00' },
    { label: 'This Month',      value: '₹1,298', icon: CreditCard, color: '#10B981' },
    { label: 'Avg Rating Given',value: '4.8★',  icon: Star,       color: '#F59E0B' },
    { label: 'Saved Addresses', value: '3',     icon: MapPin,     color: '#A78BFA' },
  ]

  return (
    <div style={{ background: '#0A0F1E', minHeight: '100vh', color: '#fff' }} className="flex">

      {/* ── SIDEBAR ── */}
      <aside className="w-64 flex-shrink-0 hidden md:flex flex-col sticky top-0 h-screen"
             style={{ background: '#0F172A', borderRight: '1px solid rgba(255,255,255,0.06)' }}>

        <div className="p-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg,#FF6B00,#FF8C00)' }}>✂</div>
            <span className="font-bold">Tailor<span style={{ color: '#FF6B00' }}>Ride</span></span>
          </Link>
        </div>

        {/* User info */}
        <div className="p-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                 style={{ background: 'rgba(255,107,0,0.15)' }}>👤</div>
            <div>
              <p className="font-semibold text-sm">Ananya Singh</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Mumbai, Maharashtra</p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 p-3 space-y-1">
          {[
            { id: 'home',       icon: Home,    label: 'Dashboard'       },
            { id: 'orders',     icon: Package, label: 'My Orders'       },
            { id: 'payments',   icon: CreditCard, label: 'Payments'     },
            { id: 'favourites', icon: Heart,   label: 'Favourite Tailors'},
            { id: 'profile',    icon: User,    label: 'My Profile'      },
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
          <Link href="/" className="nav-item w-full">
            <LogOut size={18} />
            Logout
          </Link>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex flex-col min-h-screen">

        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4"
                style={{ background: '#0A0F1E', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <h1 className="font-black text-lg">
              {nav === 'home'       ? 'Dashboard'
               : nav === 'orders'   ? 'My Orders'
               : nav === 'payments' ? 'Payments'
               : nav === 'favourites' ? 'Favourite Tailors'
               : 'My Profile'}
            </h1>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Welcome back, Ananya!</p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/book"
                  className="btn-primary flex items-center gap-2 py-2 px-5 text-sm font-semibold">
              <Scissors size={14} />
              Book Now
            </Link>
            <button onClick={() => setNotifOpen(true)}
                    className="relative p-2 rounded-xl transition-colors hover:bg-white/5">
              <Bell size={20} />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: '#FF6B00' }}></div>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6">

          {/* ── HOME ── */}
          {nav === 'home' && (
            <div>
              {/* Active Order Banner */}
              <div className="rounded-2xl p-5 mb-6"
                   style={{ background: 'linear-gradient(135deg, rgba(255,107,0,0.15), rgba(255,107,0,0.05))', border: '1px solid rgba(255,107,0,0.25)' }}>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">🛵</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="online-dot" style={{ width: 8, height: 8 }}></div>
                        <p className="text-sm font-bold" style={{ color: '#10B981' }}>Active Order</p>
                      </div>
                      <p className="font-bold">Rajesh Kumar is on the way!</p>
                      <p className="text-sm mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>Pant Alteration · ETA 8 minutes</p>
                    </div>
                  </div>
                  <Link href="/tracking"
                        className="btn-primary flex items-center gap-2 py-2 px-5 text-sm">
                    <MapPin size={14} /> Track Live
                  </Link>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map(s => (
                  <div key={s.label} className="rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center justify-between mb-3">
                      <s.icon size={20} style={{ color: s.color }} />
                    </div>
                    <p className="text-2xl font-black mb-1">{s.value}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Quick Book Services */}
              <h2 className="font-bold text-lg mb-4">Quick Book</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {[
                  { icon: '✂️', name: 'Alteration',    price: '₹199' },
                  { icon: '📐', name: 'Measurement',   price: '₹149' },
                  { icon: '🧵', name: 'Stitching',     price: '₹499' },
                  { icon: '👗', name: 'Designer Wear', price: '₹1499' },
                ].map(s => (
                  <Link key={s.name} href="/book"
                        className="rounded-2xl p-4 text-center transition-all hover:bg-white/5"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-2xl block mb-2">{s.icon}</span>
                    <p className="text-xs font-semibold">{s.name}</p>
                    <p className="text-xs mt-1" style={{ color: '#10B981' }}>{s.price}</p>
                  </Link>
                ))}
              </div>

              {/* Recent Orders */}
              <h2 className="font-bold text-lg mb-4">Recent Orders</h2>
              <div className="space-y-3">
                {ORDERS.slice(0, 3).map(order => (
                  <div key={order.id} className="rounded-2xl p-4 flex items-center gap-4"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="text-2xl w-10 text-center">
                      {order.status === 'active' ? '🛵' : order.status === 'completed' ? '✅' : '❌'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{order.service}</p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{order.tailor} · {order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">₹{order.amount}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full status-${order.status}`}>{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setNav('orders')}
                      className="flex items-center gap-2 mt-4 text-sm" style={{ color: '#FF6B00' }}>
                View all orders <ChevronRight size={14} />
              </button>
            </div>
          )}

          {/* ── ORDERS ── */}
          {nav === 'orders' && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                {['all', 'active', 'completed', 'cancelled'].map(f => (
                  <button key={f}
                          className="px-4 py-2 rounded-xl text-sm capitalize font-medium transition-all"
                          style={{ background: f === 'all' ? '#FF6B00' : 'rgba(255,255,255,0.05)', color: f === 'all' ? 'white' : 'rgba(255,255,255,0.5)' }}>
                    {f}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {ORDERS.map(order => (
                  <div key={order.id} className="rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                      <div>
                        <p className="font-bold">{order.service}</p>
                        <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
                          {order.id} · {order.tailor}
                        </p>
                        <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.35)' }}>{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">₹{order.amount}</p>
                        <span className={`text-xs px-3 py-1 rounded-full status-${order.status}`}>{order.status}</span>
                      </div>
                    </div>

                    {order.rating && (
                      <div className="flex items-center gap-1 mb-3">
                        {[1,2,3,4,5].map(s => (
                          <span key={s} style={{ color: s <= order.rating! ? '#F59E0B' : 'rgba(255,255,255,0.2)' }}>★</span>
                        ))}
                        <span className="text-xs ml-1" style={{ color: 'rgba(255,255,255,0.4)' }}>You rated</span>
                      </div>
                    )}

                    <div className="flex gap-3">
                      {order.status === 'active' && (
                        <Link href="/tracking" className="btn-primary flex items-center gap-1.5 py-2 px-4 text-sm flex-1 justify-center">
                          <MapPin size={14} /> Track Order
                        </Link>
                      )}
                      {order.status === 'completed' && (
                        <>
                          <button className="flex items-center gap-1.5 py-2 px-4 text-sm rounded-xl flex-1 justify-center transition-colors hover:bg-white/5"
                                  style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>
                            <RefreshCw size={14} /> Rebook
                          </button>
                          <button className="flex items-center gap-1.5 py-2 px-4 text-sm rounded-xl flex-1 justify-center transition-colors hover:bg-white/5"
                                  style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>
                            <Download size={14} /> Invoice
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── PAYMENTS ── */}
          {nav === 'payments' && (
            <div>
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                {[
                  { label: 'Total Spent',    value: '₹5,842', color: '#FF6B00' },
                  { label: 'Wallet Balance', value: '₹250',   color: '#10B981' },
                  { label: 'Pending',        value: '₹199',   color: '#F59E0B' },
                ].map(c => (
                  <div key={c.label} className="rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <p className="text-xs mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{c.label}</p>
                    <p className="text-3xl font-black" style={{ color: c.color }}>{c.value}</p>
                  </div>
                ))}
              </div>

              <h3 className="font-bold mb-4">Transaction History</h3>
              <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ORDERS.filter(o => o.status !== 'cancelled').map(o => (
                      <tr key={o.id}>
                        <td className="text-xs font-mono" style={{ color: '#FF6B00' }}>{o.id}</td>
                        <td className="text-sm">{o.service}</td>
                        <td className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{o.date}</td>
                        <td className="font-bold">₹{o.amount}</td>
                        <td><span className={`text-xs px-2 py-1 rounded-full status-${o.status}`}>{o.status}</span></td>
                        <td>
                          <button className="text-xs px-3 py-1 rounded-lg hover:bg-white/5 transition-colors"
                                  style={{ color: '#FF6B00', border: '1px solid rgba(255,107,0,0.2)' }}>
                            Invoice
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── FAVOURITES ── */}
          {nav === 'favourites' && (
            <div>
              <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Your saved tailors — book them again with one tap
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {FAVOURITE_TAILORS.map(t => (
                  <div key={t.name} className="card-hover rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative">
                        <span className="text-4xl">{t.img}</span>
                        <div className="absolute bottom-0 right-0 online-dot" style={{ width: 10, height: 10 }}></div>
                      </div>
                      <div>
                        <p className="font-bold">{t.name}</p>
                        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>{t.specialty}</p>
                        <p className="text-xs mt-0.5" style={{ color: '#F59E0B' }}>⭐ {t.rating}</p>
                      </div>
                    </div>
                    <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>Last booked: {t.lastBooked}</p>
                    <Link href="/book"
                          className="btn-primary w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold">
                      <RefreshCw size={14} /> Book Again
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── PROFILE ── */}
          {nav === 'profile' && (
            <div className="max-w-lg">
              <div className="rounded-2xl p-6 mb-6"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl"
                       style={{ background: 'rgba(255,107,0,0.15)' }}>👤</div>
                  <div>
                    <p className="text-xl font-black">Ananya Singh</p>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>Customer since Jan 2024</p>
                  </div>
                  <button className="ml-auto px-4 py-2 text-sm rounded-xl font-medium transition-all hover:bg-white/5"
                          style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>
                    Edit
                  </button>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Mobile', value: '+91 99887 76655' },
                    { label: 'Email',  value: 'ananya.singh@email.com' },
                    { label: 'City',   value: 'Mumbai, Maharashtra' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between py-3 text-sm"
                         style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <span style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Saved Addresses */}
              <div className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">Saved Addresses</h3>
                  <button className="text-sm" style={{ color: '#FF6B00' }}>+ Add</button>
                </div>
                {[
                  { icon: '🏠', label: 'Home',   addr: '204, Shree Apt, Andheri West, Mumbai' },
                  { icon: '🏢', label: 'Office', addr: '12, BKC Tower, Bandra Kurla Complex' },
                ].map(a => (
                  <div key={a.label} className="flex items-center gap-3 py-3"
                       style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span className="text-xl">{a.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{a.label}</p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{a.addr}</p>
                    </div>
                    <button style={{ color: 'rgba(255,255,255,0.3)' }} className="hover:text-red-400 transition-colors">
                      <X size={14} />
                    </button>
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
            { id: 'home',   icon: Home,    label: 'Home'   },
            { id: 'orders', icon: Package, label: 'Orders' },
            { id: 'payments', icon: CreditCard, label: 'Pay'},
            { id: 'profile',icon: User,    label: 'Profile'},
          ].map(item => (
            <button key={item.id}
                    onClick={() => setNav(item.id as NavSection)}
                    className="flex-1 flex flex-col items-center py-3 text-xs gap-1 transition-colors"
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
