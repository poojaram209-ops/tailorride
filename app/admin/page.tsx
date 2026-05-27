'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users, Package, TrendingUp, Star, DollarSign, MapPin, Scissors,
  Bell, Search, BarChart3, AlertCircle, CheckCircle, XCircle,
  Home, Settings, LogOut, ChevronRight, RefreshCw, Eye,
  Zap, Globe, Activity, Clock
} from 'lucide-react'

const CUSTOMERS = [
  { id: 'C001', name: 'Ananya Singh',   city: 'Mumbai',    orders: 8,  spent: '₹2,840', joined: 'Jan 2024', status: 'active' },
  { id: 'C002', name: 'Rohit Verma',    city: 'Delhi',     orders: 5,  spent: '₹1,540', joined: 'Feb 2024', status: 'active' },
  { id: 'C003', name: 'Meera Patel',    city: 'Ahmedabad', orders: 12, spent: '₹4,210', joined: 'Dec 2023', status: 'active' },
  { id: 'C004', name: 'Suresh Kumar',   city: 'Bangalore', orders: 3,  spent: '₹890',   joined: 'Mar 2024', status: 'active' },
  { id: 'C005', name: 'Priya Nair',     city: 'Chennai',   orders: 7,  spent: '₹2,200', joined: 'Jan 2024', status: 'inactive' },
]

const TAILORS = [
  { id: 'T001', name: 'Rajesh Kumar',   city: 'Mumbai',    rating: 4.9, orders: 1240, earnings: '₹48,200', status: 'active',  kyc: true  },
  { id: 'T002', name: 'Priya Sharma',   city: 'Delhi',     rating: 4.8, orders: 890,  earnings: '₹32,400', status: 'active',  kyc: true  },
  { id: 'T003', name: 'Mohammed Iqbal', city: 'Ahmedabad', rating: 4.9, orders: 1560, earnings: '₹58,900', status: 'active',  kyc: true  },
  { id: 'T004', name: 'Sunita Devi',    city: 'Bangalore', rating: 4.7, orders: 672,  earnings: '₹24,100', status: 'active',  kyc: true  },
  { id: 'T005', name: 'New Tailor',     city: 'Pune',      rating: null,orders: 0,    earnings: '₹0',      status: 'pending', kyc: false },
]

const ORDERS = [
  { id: '#TR-08341', customer: 'Ananya S.',  tailor: 'Rajesh K.',  service: 'Pant Alteration',  city: 'Mumbai',    amount: 199, status: 'active',    time: 'Now'        },
  { id: '#TR-08219', customer: 'Rohit V.',   tailor: 'Priya S.',   service: 'Blouse Stitching', city: 'Delhi',     amount: 549, status: 'active',    time: '30 min ago' },
  { id: '#TR-07892', customer: 'Meera P.',   tailor: 'M. Iqbal',   service: 'Measurements',     city: 'Ahmedabad', amount: 149, status: 'completed', time: '2 hrs ago'  },
  { id: '#TR-07105', customer: 'Suresh K.',  tailor: 'Sunita D.',  service: 'Suit Alteration',  city: 'Bangalore', amount: 399, status: 'completed', time: 'Yesterday'  },
  { id: '#TR-06234', customer: 'Priya N.',   tailor: 'Arjun M.',   service: 'Designer Wear',    city: 'Chennai',   amount: 1499,status: 'cancelled', time: 'Yesterday'  },
]

const CITY_STATS = [
  { city: 'Mumbai',    tailors: 89,  orders: 2840, revenue: '₹4.2L', share: 28 },
  { city: 'Delhi',     tailors: 72,  orders: 2100, revenue: '₹3.1L', share: 21 },
  { city: 'Ahmedabad', tailors: 64,  orders: 1890, revenue: '₹2.8L', share: 19 },
  { city: 'Bangalore', tailors: 58,  orders: 1640, revenue: '₹2.4L', share: 16 },
  { city: 'Chennai',   tailors: 41,  orders: 1280, revenue: '₹1.9L', share: 13 },
  { city: 'Pune',      tailors: 32,  orders: 890,  revenue: '₹1.3L', share: 9  },
]

type AdminSection = 'overview' | 'orders' | 'customers' | 'tailors' | 'cities' | 'settings'

export default function AdminDashboard() {
  const [section, setSection] = useState<AdminSection>('overview')
  const [liveOrders, setLiveOrders] = useState(284)
  const [activeTailors, setActiveTailors] = useState(312)
  const [revenue, setRevenue] = useState(142840)
  const [activeCustomers, setActiveCustomers] = useState(891)

  // Simulate live data updates
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveOrders(n => n + Math.floor(Math.random() * 3))
      setActiveTailors(n => n + (Math.random() > 0.5 ? 1 : -1))
      setRevenue(n => n + Math.floor(Math.random() * 500))
      setActiveCustomers(n => n + Math.floor(Math.random() * 2))
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const revenueData = [420, 380, 560, 640, 720, 680, 890, 760, 820, 940, 880, 1020]
  const maxRev = Math.max(...revenueData)

  return (
    <div style={{ background: '#0A0F1E', minHeight: '100vh', color: '#fff' }} className="flex">

      {/* ── SIDEBAR ── */}
      <aside className="w-60 flex-shrink-0 hidden md:flex flex-col sticky top-0 h-screen"
             style={{ background: '#060A14', borderRight: '1px solid rgba(255,255,255,0.06)' }}>

        <div className="p-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg,#FF6B00,#FF8C00)' }}>✂</div>
            <span className="font-bold text-sm">Tailor<span style={{ color: '#FF6B00' }}>Ride</span></span>
          </Link>
          <div className="mt-1.5 text-xs px-2 py-0.5 rounded-full inline-block"
               style={{ background: 'rgba(239,68,68,0.15)', color: '#EF4444' }}>
            Admin Panel
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {[
            { id: 'overview',   icon: Home,      label: 'Overview'      },
            { id: 'orders',     icon: Package,   label: 'Live Orders'   },
            { id: 'customers',  icon: Users,     label: 'Customers'     },
            { id: 'tailors',    icon: Scissors,  label: 'Tailors'       },
            { id: 'cities',     icon: Globe,     label: 'Cities'        },
            { id: 'settings',   icon: Settings,  label: 'Settings'      },
          ].map(item => (
            <button key={item.id}
                    onClick={() => setSection(item.id as AdminSection)}
                    className={`nav-item w-full ${section === item.id ? 'active' : ''}`}>
              <item.icon size={18} />
              {item.label}
              {item.id === 'orders' && (
                <span className="ml-auto text-xs px-1.5 py-0.5 rounded-full font-bold"
                      style={{ background: '#FF6B00', color: 'white' }}>{liveOrders}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 pb-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-3 px-3 py-3 mb-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                 style={{ background: 'rgba(255,107,0,0.15)' }}>👤</div>
            <div>
              <p className="text-xs font-semibold">Admin User</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>admin@tailorride.in</p>
            </div>
          </div>
          <Link href="/" className="nav-item w-full"><LogOut size={18} /> Logout</Link>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4"
                 style={{ background: '#0A0F1E', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <h1 className="font-black text-lg">
              {section === 'overview'  ? 'Overview Dashboard'
               : section === 'orders'  ? 'Live Orders'
               : section === 'customers' ? 'Customer Management'
               : section === 'tailors'   ? 'Tailor Management'
               : section === 'cities'    ? 'City Performance'
               : 'Settings'}
            </h1>
            <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
              <div className="online-dot" style={{ width: 6, height: 6 }}></div>
              <span>Live data · Updates every 3s</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input className="input-field text-sm py-2 pr-4" style={{ paddingLeft: '36px', width: '200px' }}
                     placeholder="Search..." />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2"
                      style={{ color: 'rgba(255,255,255,0.3)' }} />
            </div>
            <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
              <Bell size={20} />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: '#EF4444' }}></div>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6">

          {/* ── OVERVIEW ── */}
          {section === 'overview' && (
            <div>
              {/* Live metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Live Orders',      value: liveOrders,                        icon: Zap,         color: '#FF6B00', trend: '+12%' },
                  { label: 'Active Tailors',   value: activeTailors,                     icon: Scissors,    color: '#10B981', trend: '+5%'  },
                  { label: 'Active Customers', value: activeCustomers,                   icon: Users,       color: '#A78BFA', trend: '+8%'  },
                  { label: "Today's Revenue",  value: `₹${(revenue / 100).toFixed(0)}K`, icon: DollarSign,  color: '#F59E0B', trend: '+23%' },
                ].map(s => (
                  <div key={s.label} className="rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center justify-between mb-3">
                      <s.icon size={20} style={{ color: s.color }} />
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981' }}>
                        {s.trend}
                      </span>
                    </div>
                    <p className="text-2xl font-black mb-1">{s.value.toLocaleString()}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label}</p>
                    <div className="online-dot mt-2" style={{ width: 8, height: 8 }}></div>
                  </div>
                ))}
              </div>

              {/* Revenue chart */}
              <div className="grid lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2 rounded-2xl p-6"
                     style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="font-bold">Revenue (12 Months)</h3>
                      <p className="text-2xl font-black mt-1" style={{ color: '#FF6B00' }}>₹14.2L</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold px-3 py-1.5 rounded-xl"
                            style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981' }}>
                        +32% YoY
                      </span>
                    </div>
                  </div>
                  <div className="flex items-end gap-1.5 h-32">
                    {['J','F','M','A','M','J','J','A','S','O','N','D'].map((m, i) => (
                      <div key={m} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full rounded-t-md transition-all"
                             style={{
                               height: `${(revenueData[i] / maxRev) * 100}%`,
                               background: i === 11 ? 'linear-gradient(180deg,#FF6B00,#FF8C00)' : 'rgba(255,255,255,0.1)',
                               minHeight: 6
                             }}></div>
                        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick stats */}
                <div className="space-y-4">
                  {[
                    { label: 'Commission Rate',  value: '12%',   sub: 'Platform cut',      color: '#FF6B00' },
                    { label: 'Conversion Rate',  value: '68%',   sub: 'Requests → Orders', color: '#10B981' },
                    { label: 'Avg Order Value',  value: '₹486',  sub: 'Per transaction',   color: '#A78BFA' },
                    { label: 'Customer Sat.',    value: '4.8★',  sub: 'Avg rating given',  color: '#F59E0B' },
                  ].map(s => (
                    <div key={s.label} className="flex items-center justify-between p-4 rounded-xl"
                         style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div>
                        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.25)' }}>{s.sub}</p>
                      </div>
                      <p className="text-xl font-black" style={{ color: s.color }}>{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent orders */}
              <div className="rounded-2xl overflow-hidden"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center justify-between p-5"
                     style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <h3 className="font-bold">Live Orders</h3>
                  <button onClick={() => setSection('orders')}
                          className="text-sm flex items-center gap-1" style={{ color: '#FF6B00' }}>
                    View All <ChevronRight size={14} />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Tailor</th>
                        <th>Service</th>
                        <th>City</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ORDERS.slice(0, 5).map(o => (
                        <tr key={o.id}>
                          <td className="text-xs font-mono" style={{ color: '#FF6B00' }}>{o.id}</td>
                          <td className="text-sm">{o.customer}</td>
                          <td className="text-sm">{o.tailor}</td>
                          <td className="text-sm">{o.service}</td>
                          <td className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{o.city}</td>
                          <td className="font-bold">₹{o.amount}</td>
                          <td><span className={`text-xs px-2 py-1 rounded-full status-${o.status}`}>{o.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── ORDERS ── */}
          {section === 'orders' && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                {['all', 'active', 'completed', 'cancelled'].map(f => (
                  <button key={f}
                          className="px-4 py-2 rounded-xl text-sm capitalize font-medium transition-all"
                          style={{ background: f === 'all' ? '#FF6B00' : 'rgba(255,255,255,0.05)', color: f === 'all' ? 'white' : 'rgba(255,255,255,0.5)' }}>
                    {f} {f === 'active' ? `(${liveOrders})` : ''}
                  </button>
                ))}
                <button className="ml-auto flex items-center gap-2 text-sm px-4 py-2 rounded-xl hover:bg-white/5 transition-colors"
                        style={{ color: 'rgba(255,255,255,0.5)' }}>
                  <RefreshCw size={14} /> Refresh
                </button>
              </div>
              <div className="rounded-2xl overflow-hidden"
                   style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Tailor</th>
                      <th>Service</th>
                      <th>City</th>
                      <th>Time</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ORDERS.map(o => (
                      <tr key={o.id}>
                        <td className="text-xs font-mono" style={{ color: '#FF6B00' }}>{o.id}</td>
                        <td className="text-sm">{o.customer}</td>
                        <td className="text-sm">{o.tailor}</td>
                        <td className="text-sm">{o.service}</td>
                        <td className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{o.city}</td>
                        <td className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{o.time}</td>
                        <td className="font-bold">₹{o.amount}</td>
                        <td><span className={`text-xs px-2 py-1 rounded-full status-${o.status}`}>{o.status}</span></td>
                        <td>
                          <button className="text-xs px-3 py-1 rounded-lg transition-all hover:bg-white/5"
                                  style={{ color: '#FF6B00', border: '1px solid rgba(255,107,0,0.2)' }}>
                            <Eye size={12} className="inline mr-1" /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── CUSTOMERS ── */}
          {section === 'customers' && (
            <div>
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Total Customers', value: '12,841', color: '#FF6B00' },
                  { label: 'Active This Month', value: '3,290', color: '#10B981' },
                  { label: 'New This Week', value: '248',   color: '#A78BFA' },
                ].map(c => (
                  <div key={c.label} className="rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <p className="text-3xl font-black mb-1" style={{ color: c.color }}>{c.value}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{c.label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl overflow-hidden"
                   style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Customer ID</th>
                      <th>Name</th>
                      <th>City</th>
                      <th>Orders</th>
                      <th>Total Spent</th>
                      <th>Joined</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CUSTOMERS.map(c => (
                      <tr key={c.id}>
                        <td className="text-xs font-mono" style={{ color: '#A78BFA' }}>{c.id}</td>
                        <td className="text-sm font-medium">{c.name}</td>
                        <td className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{c.city}</td>
                        <td className="font-bold">{c.orders}</td>
                        <td className="font-bold" style={{ color: '#10B981' }}>{c.spent}</td>
                        <td className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{c.joined}</td>
                        <td><span className={`text-xs px-2 py-1 rounded-full status-${c.status}`}>{c.status}</span></td>
                        <td>
                          <button className="text-xs px-3 py-1 rounded-lg transition-all hover:bg-white/5"
                                  style={{ color: '#FF6B00', border: '1px solid rgba(255,107,0,0.2)' }}>
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── TAILORS ── */}
          {section === 'tailors' && (
            <div>
              <div className="grid sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Total Tailors',  value: '524',  color: '#FF6B00' },
                  { label: 'Online Now',     value: activeTailors.toString(), color: '#10B981' },
                  { label: 'Pending KYC',    value: '12',   color: '#F59E0B' },
                  { label: 'Avg Rating',     value: '4.8',  color: '#A78BFA' },
                ].map(c => (
                  <div key={c.label} className="rounded-2xl p-5"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <p className="text-3xl font-black mb-1" style={{ color: c.color }}>{c.value}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{c.label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl overflow-hidden"
                   style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Tailor ID</th>
                      <th>Name</th>
                      <th>City</th>
                      <th>Rating</th>
                      <th>Orders</th>
                      <th>Earnings</th>
                      <th>KYC</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TAILORS.map(t => (
                      <tr key={t.id}>
                        <td className="text-xs font-mono" style={{ color: '#10B981' }}>{t.id}</td>
                        <td className="text-sm font-medium">{t.name}</td>
                        <td className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{t.city}</td>
                        <td>{t.rating ? <span style={{ color: '#F59E0B' }}>⭐ {t.rating}</span> : <span style={{ color: 'rgba(255,255,255,0.2)' }}>–</span>}</td>
                        <td className="font-bold">{t.orders}</td>
                        <td className="font-bold" style={{ color: '#10B981' }}>{t.earnings}</td>
                        <td>{t.kyc
                          ? <CheckCircle size={16} style={{ color: '#10B981' }} />
                          : <XCircle size={16} style={{ color: '#EF4444' }} />}
                        </td>
                        <td><span className={`text-xs px-2 py-1 rounded-full ${t.status === 'active' ? 'status-active' : 'status-pending'}`}>{t.status}</span></td>
                        <td>
                          <button className="text-xs px-3 py-1 rounded-lg transition-all hover:bg-white/5"
                                  style={{ color: t.status === 'pending' ? '#F59E0B' : '#FF6B00', border: `1px solid ${t.status === 'pending' ? 'rgba(234,179,8,0.2)' : 'rgba(255,107,0,0.2)'}` }}>
                            {t.status === 'pending' ? 'Approve' : 'View'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── CITIES ── */}
          {section === 'cities' && (
            <div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {CITY_STATS.map(city => (
                  <div key={city.city} className="rounded-2xl p-5 card-hover"
                       style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} style={{ color: '#FF6B00' }} />
                        <h3 className="font-bold">{city.city}</h3>
                      </div>
                      <span className="text-xs font-bold px-2 py-1 rounded-lg"
                            style={{ background: 'rgba(255,107,0,0.15)', color: '#FF6B00' }}>
                        {city.share}% share
                      </span>
                    </div>
                    <div className="progress-bar mb-4">
                      <div className="progress-fill" style={{ width: `${city.share * 3.5}%` }}></div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: 'Tailors',  value: city.tailors },
                        { label: 'Orders',   value: city.orders.toLocaleString() },
                        { label: 'Revenue',  value: city.revenue },
                      ].map(({ label, value }) => (
                        <div key={label} className="text-center p-2 rounded-xl"
                             style={{ background: 'rgba(255,255,255,0.04)' }}>
                          <p className="text-sm font-bold">{value}</p>
                          <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── SETTINGS ── */}
          {section === 'settings' && (
            <div className="max-w-2xl">
              <div className="space-y-4">
                {[
                  { category: 'Platform Settings', items: [
                    { label: 'Platform Commission Rate', value: '12%', editable: true },
                    { label: 'Search Radius (km)', value: '5 km', editable: true },
                    { label: 'Request Timeout (sec)', value: '30s', editable: true },
                    { label: 'Express Surcharge Rate', value: '50%', editable: true },
                  ]},
                  { category: 'Notifications', items: [
                    { label: 'Send Booking Confirmation', value: 'Enabled', editable: false },
                    { label: 'SMS Alerts', value: 'Enabled', editable: false },
                    { label: 'Email Notifications', value: 'Enabled', editable: false },
                  ]},
                  { category: 'Payment', items: [
                    { label: 'Payout Cycle', value: 'Weekly', editable: true },
                    { label: 'Min Payout Amount', value: '₹500', editable: true },
                    { label: 'Payment Gateway', value: 'Razorpay', editable: false },
                  ]},
                ].map(({ category, items }) => (
                  <div key={category} className="rounded-2xl overflow-hidden"
                       style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="px-5 py-4" style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <h3 className="font-bold text-sm">{category}</h3>
                    </div>
                    {items.map(({ label, value, editable }) => (
                      <div key={label} className="flex items-center justify-between px-5 py-4"
                           style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{label}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold">{value}</span>
                          {editable && (
                            <button className="text-xs px-3 py-1 rounded-lg"
                                    style={{ background: 'rgba(255,107,0,0.1)', color: '#FF6B00', border: '1px solid rgba(255,107,0,0.2)' }}>
                              Edit
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
