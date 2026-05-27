'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, Loader2, Eye, EyeOff } from 'lucide-react'

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', password: '', confirmPassword: '', referral: ''
  })
  const [showPass, setShowPass] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const sendOtp = () => {
    setLoading(true)
    setTimeout(() => { setLoading(false); setOtpSent(true) }, 1500)
  }

  const handleOtpChange = (val: string, i: number) => {
    if (!/^\d*$/.test(val)) return
    const next = [...otp]
    next[i] = val.slice(-1)
    setOtp(next)
    if (val && i < 5) document.getElementById(`reg-otp-${i + 1}`)?.focus()
  }

  const handleRegister = () => {
    setLoading(true)
    setTimeout(() => { window.location.href = '/customer/dashboard' }, 2000)
  }

  return (
    <div style={{ background: '#0A0F1E', minHeight: '100vh', color: '#fff' }}
         className="flex items-center justify-center p-4">

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style={{ background: 'radial-gradient(circle, #FF6B00, transparent)' }}></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm mb-6 hover:text-orange-400 transition-colors"
              style={{ color: 'rgba(255,255,255,0.5)' }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="rounded-3xl p-8"
             style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>

          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                 style={{ background: 'linear-gradient(135deg,#FF6B00,#FF8C00)' }}>✂</div>
          </div>

          <h1 className="text-2xl font-black text-center mb-1">Create Account</h1>
          <p className="text-sm text-center mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Join TailorRide as a customer
          </p>

          {/* Step indicators */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2].map(s => (
              <div key={s} className="w-8 h-1.5 rounded-full transition-all"
                   style={{ background: step >= s ? '#FF6B00' : 'rgba(255,255,255,0.1)' }}></div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Full Name *</label>
                <input className="input-field" placeholder="Enter your full name" value={form.name} onChange={update('name')} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Mobile Number *</label>
                <div className="flex gap-2">
                  <div className="px-3 py-3 rounded-xl text-sm flex-shrink-0"
                       style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    🇮🇳 +91
                  </div>
                  <input className="input-field flex-1" type="tel" maxLength={10}
                         placeholder="10-digit mobile number"
                         value={form.phone} onChange={update('phone')} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Email (optional)</label>
                <input className="input-field" type="email" placeholder="your@email.com" value={form.email} onChange={update('email')} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Password *</label>
                <div className="relative">
                  <input className="input-field pr-12" type={showPass ? 'text' : 'password'}
                         placeholder="At least 8 characters"
                         value={form.password} onChange={update('password')} />
                  <button onClick={() => setShowPass(!showPass)}
                          className="absolute right-3 top-1/2 -translate-y-1/2"
                          style={{ color: 'rgba(255,255,255,0.4)' }}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Referral Code (optional)</label>
                <input className="input-field" placeholder="Enter referral code for ₹100 off"
                       value={form.referral} onChange={update('referral')} />
              </div>

              <button
                onClick={() => { if (form.name && form.phone.length >= 10) { sendOtp(); setStep(2) } }}
                disabled={!form.name || form.phone.length < 10}
                className="btn-primary w-full py-3.5 font-bold disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Please wait...</> : 'Continue →'}
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="text-center mb-6">
                <p className="text-sm mb-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  OTP sent to <strong>+91 {form.phone}</strong>
                </p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Enter the 6-digit code to verify</p>
              </div>

              <div className="flex gap-2 justify-center mb-6">
                {otp.map((digit, i) => (
                  <input key={i} id={`reg-otp-${i}`}
                         className="w-11 h-11 text-center text-lg font-bold rounded-xl outline-none transition-all"
                         style={{
                           background: 'rgba(255,255,255,0.06)',
                           border: digit ? '2px solid #FF6B00' : '2px solid rgba(255,255,255,0.1)',
                           color: 'white'
                         }}
                         maxLength={1} value={digit}
                         onChange={e => handleOtpChange(e.target.value, i)}
                         onKeyDown={e => {
                           if (e.key === 'Backspace' && !digit && i > 0)
                             document.getElementById(`reg-otp-${i - 1}`)?.focus()
                         }} />
                ))}
              </div>

              <button onClick={handleRegister}
                      disabled={otp.some(d => !d) || loading}
                      className="btn-primary w-full py-3.5 font-bold disabled:opacity-50 flex items-center justify-center gap-2">
                {loading
                  ? <><Loader2 size={16} className="animate-spin" /> Creating account...</>
                  : <><CheckCircle size={16} /> Create My Account</>
                }
              </button>

              <button onClick={() => setStep(1)}
                      className="w-full text-sm mt-4 py-2 text-center hover:text-orange-400 transition-colors"
                      style={{ color: 'rgba(255,255,255,0.4)' }}>
                ← Edit Details
              </button>
            </div>
          )}

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }}></div>
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>OR</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }}></div>
          </div>

          <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl font-medium text-sm transition-all hover:bg-white/5"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign up with Google
          </button>

          <p className="text-center text-sm mt-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Already have an account?{' '}
            <Link href="/auth/login" style={{ color: '#FF6B00' }} className="font-semibold hover:underline">
              Login
            </Link>
          </p>

          <p className="text-center text-xs mt-4 leading-relaxed" style={{ color: 'rgba(255,255,255,0.25)' }}>
            By creating an account, you agree to our{' '}
            <a href="#" style={{ color: 'rgba(255,255,255,0.4)' }}>Terms of Service</a> and{' '}
            <a href="#" style={{ color: 'rgba(255,255,255,0.4)' }}>Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  )
}
