'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Upload, CheckCircle, Loader2, Star, TrendingUp, Shield, Clock } from 'lucide-react'

const STEPS = ['Personal Info', 'KYC Documents', 'Skills & Experience', 'Bank Details', 'Done!']
const SPECIALIZATIONS = [
  "Men's Clothing", "Women's Clothing", "Kids' Clothing", "Bridal Wear",
  "Traditional Wear", "Corporate Uniforms", "Designer Wear", "Alterations", "Embroidery",
]

export default function TailorJoinPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '',
    aadhaar: '', pan: '', experience: '', specializations: [] as string[],
    bankName: '', accountNo: '', ifsc: '', upi: '',
  })
  const [loading, setLoading] = useState(false)

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const toggleSpec = (s: string) => setForm(f => ({
    ...f, specializations: f.specializations.includes(s)
      ? f.specializations.filter(x => x !== s)
      : [...f.specializations, s]
  }))

  const handleNext = () => {
    if (step < 4) setStep(s => s + 1)
  }

  const handleSubmit = () => {
    setLoading(true)
    setTimeout(() => { setLoading(false); setStep(4) }, 2000)
  }

  return (
    <div style={{ background: '#0A0F1E', minHeight: '100vh', color: '#fff' }}>

      {/* Hero strip */}
      <div style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-custom py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft size={18} />
            <span className="font-bold text-lg">Tailor<span style={{ color: '#FF6B00' }}>Ride</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {[['₹800+', 'Avg Daily Earnings'], ['Flexible', 'Work Hours'], ['Weekly', 'Payouts']].map(([v, l]) => (
              <div key={l} className="text-center">
                <p className="font-bold text-sm" style={{ color: '#FF6B00' }}>{v}</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-custom py-10">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT – Benefits */}
          <div className="hidden lg:block">
            <h2 className="text-2xl font-black mb-2">Join as a <span className="gradient-text">Tailor Partner</span></h2>
            <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Grow your tailoring business. Earn more. Work on your terms.
            </p>
            {[
              { icon: TrendingUp, color: '#FF6B00', title: '₹800–₹2000/day',     desc: 'Average daily earnings for our active tailors' },
              { icon: Clock,      color: '#10B981', title: 'Your Schedule',        desc: 'Go online when you want. Take a break anytime.' },
              { icon: Shield,     color: '#A78BFA', title: 'Verified & Trusted',   desc: 'Platform handles customer trust & safety' },
              { icon: Star,       color: '#F59E0B', title: 'Grow Your Reputation', desc: 'Build ratings and become a top-rated tailor' },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                     style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <p className="font-bold text-sm">{title}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>{desc}</p>
                </div>
              </div>
            ))}

            {/* Testimonial */}
            <div className="rounded-2xl p-4 mt-8"
                 style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)' }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">👨</span>
                <div>
                  <p className="text-sm font-bold">Rajesh Kumar</p>
                  <p className="text-xs" style={{ color: '#F59E0B' }}>⭐⭐⭐⭐⭐ Top Tailor</p>
                </div>
              </div>
              <p className="text-xs italic" style={{ color: 'rgba(255,255,255,0.6)' }}>
                "I earn ₹1,200 per day on average. TailorRide changed my life — I get consistent orders and the app is very easy to use."
              </p>
            </div>
          </div>

          {/* RIGHT – Form */}
          <div className="lg:col-span-2">

            {/* Step progress */}
            <div className="flex items-center justify-between mb-8">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                         style={{
                           background: i < step ? '#10B981' : i === step ? '#FF6B00' : '#1E293B',
                           color: i <= step ? 'white' : 'rgba(255,255,255,0.3)',
                         }}>
                      {i < step ? <CheckCircle size={14} /> : i + 1}
                    </div>
                    <span className="text-xs mt-1 hidden sm:block" style={{ color: i === step ? '#FF6B00' : 'rgba(255,255,255,0.3)' }}>
                      {s}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="flex-1 h-0.5 mx-2"
                         style={{ background: i < step ? '#10B981' : 'rgba(255,255,255,0.08)', minWidth: 20 }}>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-3xl p-7"
                 style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>

              {/* STEP 0 – Personal Info */}
              {step === 0 && (
                <div>
                  <h3 className="text-xl font-black mb-5">Personal Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Full Name *</label>
                      <input className="input-field" placeholder="As on Aadhaar card" value={form.name} onChange={update('name')} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Mobile Number *</label>
                      <div className="flex gap-2">
                        <div className="px-3 py-3 rounded-xl text-sm"
                             style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                          🇮🇳 +91
                        </div>
                        <input className="input-field flex-1" type="tel" maxLength={10} placeholder="10-digit number"
                               value={form.phone} onChange={update('phone')} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Email Address *</label>
                      <input className="input-field" type="email" placeholder="your@email.com" value={form.email} onChange={update('email')} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>City *</label>
                      <select className="input-field" style={{ appearance: 'none' }}>
                        <option value="">Select your city</option>
                        {['Mumbai', 'Delhi', 'Ahmedabad', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad', 'Kolkata'].map(c => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Full Address *</label>
                      <input className="input-field" placeholder="Building, Street, Area, City, PIN code"
                             value={form.address} onChange={update('address')} />
                    </div>
                  </div>

                  {/* Profile Photo */}
                  <div className="mt-4">
                    <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Profile Photo</label>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                           style={{ background: 'rgba(255,255,255,0.04)', border: '2px dashed rgba(255,255,255,0.12)' }}>
                        👤
                      </div>
                      <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-white/5"
                              style={{ border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)' }}>
                        <Upload size={15} /> Upload Photo
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 1 – KYC */}
              {step === 1 && (
                <div>
                  <h3 className="text-xl font-black mb-2">KYC Verification</h3>
                  <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    Required for identity verification. Your data is encrypted and secure.
                  </p>

                  {[
                    { key: 'aadhaar', label: 'Aadhaar Number *', placeholder: 'XXXX XXXX XXXX', maxLen: 14 },
                    { key: 'pan',     label: 'PAN Number *',     placeholder: 'ABCDE1234F',    maxLen: 10 },
                  ].map(({ key, label, placeholder, maxLen }) => (
                    <div key={key} className="mb-5">
                      <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</label>
                      <input className="input-field" placeholder={placeholder} maxLength={maxLen}
                             value={form[key as keyof typeof form] as string}
                             onChange={update(key as keyof typeof form)} />
                    </div>
                  ))}

                  {/* Document uploads */}
                  {[
                    { label: 'Aadhaar Card (Front)', sub: 'JPG, PNG or PDF · Max 5MB' },
                    { label: 'Aadhaar Card (Back)',  sub: 'JPG, PNG or PDF · Max 5MB' },
                    { label: 'PAN Card',             sub: 'JPG, PNG or PDF · Max 5MB' },
                  ].map(({ label, sub }) => (
                    <div key={label} className="mb-4">
                      <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</label>
                      <div className="flex items-center gap-3 p-4 rounded-xl cursor-pointer hover:bg-white/5 transition-colors"
                           style={{ border: '2px dashed rgba(255,255,255,0.12)' }}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                             style={{ background: 'rgba(255,107,0,0.1)' }}>
                          <Upload size={18} style={{ color: '#FF6B00' }} />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Click to upload</p>
                          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{sub}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* STEP 2 – Skills */}
              {step === 2 && (
                <div>
                  <h3 className="text-xl font-black mb-5">Skills & Experience</h3>
                  <div className="mb-5">
                    <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Years of Experience *</label>
                    <select className="input-field" value={form.experience} onChange={update('experience')} style={{ appearance: 'none' }}>
                      <option value="">Select experience</option>
                      {['Less than 1 year', '1-2 years', '3-5 years', '5-10 years', '10+ years'].map(e => (
                        <option key={e}>{e}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      Specializations * <span style={{ color: 'rgba(255,255,255,0.3)' }}>(select all that apply)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SPECIALIZATIONS.map(s => (
                        <button key={s}
                                onClick={() => toggleSpec(s)}
                                className="px-4 py-2 rounded-xl text-sm transition-all"
                                style={{
                                  background: form.specializations.includes(s) ? '#FF6B00' : 'rgba(255,255,255,0.05)',
                                  color: form.specializations.includes(s) ? 'white' : 'rgba(255,255,255,0.6)',
                                  border: form.specializations.includes(s) ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                }}>
                          {form.specializations.includes(s) && <CheckCircle size={12} className="inline mr-1" />}
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Work samples */}
                  <div className="mt-5">
                    <label className="block text-xs font-medium mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>Work Samples (optional)</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[0, 1, 2].map(i => (
                        <div key={i} className="aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-colors"
                             style={{ border: '2px dashed rgba(255,255,255,0.1)' }}>
                          <Upload size={20} style={{ color: 'rgba(255,255,255,0.3)' }} />
                          <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>Upload</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 – Bank Details */}
              {step === 3 && (
                <div>
                  <h3 className="text-xl font-black mb-2">Bank & Payment Details</h3>
                  <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>For receiving your weekly payouts</p>
                  <div className="space-y-4 mb-5">
                    {[
                      { key: 'bankName', label: 'Bank Name', placeholder: 'State Bank of India' },
                      { key: 'accountNo', label: 'Account Number', placeholder: 'Your bank account number' },
                      { key: 'ifsc', label: 'IFSC Code', placeholder: 'SBIN0000123' },
                      { key: 'upi', label: 'UPI ID (optional)', placeholder: 'yourname@upi' },
                    ].map(({ key, label, placeholder }) => (
                      <div key={key}>
                        <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</label>
                        <input className="input-field" placeholder={placeholder}
                               value={form[key as keyof typeof form] as string}
                               onChange={update(key as keyof typeof form)} />
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl p-4" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                    <p className="text-xs font-semibold mb-1" style={{ color: '#10B981' }}>🔒 Your bank details are encrypted</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      We use bank-grade encryption. Your account details are only used for weekly payouts and are never shared with customers.
                    </p>
                  </div>

                  <button onClick={handleSubmit} disabled={loading}
                          className="btn-primary w-full mt-6 py-4 flex items-center justify-center gap-2 font-bold disabled:opacity-60 text-base">
                    {loading
                      ? <><Loader2 size={18} className="animate-spin" /> Submitting application...</>
                      : <><CheckCircle size={18} /> Submit Application</>
                    }
                  </button>
                </div>
              )}

              {/* STEP 4 – Success */}
              {step === 4 && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mx-auto mb-6"
                       style={{ background: 'rgba(16,185,129,0.15)', border: '2px solid rgba(16,185,129,0.3)' }}>
                    🎉
                  </div>
                  <h3 className="text-2xl font-black mb-2 gradient-text-green">Application Submitted!</h3>
                  <p className="mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    Welcome to the TailorRide family! Your application is under review.
                  </p>
                  <div className="space-y-3 mb-8 text-left">
                    {[
                      'Document verification (24-48 hours)',
                      'Background check (48 hours)',
                      'Skill assessment call from our team',
                      'Account activation & onboarding session',
                    ].map((step, i) => (
                      <div key={step} className="flex items-center gap-3 text-sm">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                             style={{ background: 'rgba(255,107,0,0.2)', color: '#FF6B00' }}>{i + 1}</div>
                        <span style={{ color: 'rgba(255,255,255,0.7)' }}>{step}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/tailor/dashboard" className="btn-primary inline-flex items-center gap-2 px-8 py-3 font-bold">
                    Go to Tailor Dashboard <ArrowRight size={16} />
                  </Link>
                </div>
              )}

              {/* Navigation */}
              {step < 3 && (
                <div className="flex justify-between mt-8 pt-5"
                     style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <button onClick={() => setStep(s => Math.max(s - 1, 0))} disabled={step === 0}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all disabled:opacity-30"
                          style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button onClick={handleNext}
                          className="btn-primary flex items-center gap-2 px-6 py-2.5">
                    Continue <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
