'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Phone, Mail, Eye, EyeOff, Loader2, CheckCircle, Scissors } from 'lucide-react'

type Mode = 'phone' | 'email'

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>('phone')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const sendOtp = () => {
    if (phone.length < 10) { setError('Enter a valid 10-digit number'); return }
    setError('')
    setLoading(true)
    setTimeout(() => { setLoading(false); setOtpSent(true) }, 2000)
  }

  const handleOtpChange = (val: string, i: number) => {
    if (!/^\d*$/.test(val)) return
    const next = [...otp]
    next[i] = val.slice(-1)
    setOtp(next)
    if (val && i < 5) {
      const el = document.getElementById(`otp-${i + 1}`)
      el?.focus()
    }
  }

  const handleLogin = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      window.location.href = '/customer/dashboard'
    }, 1500)
  }

  return (
    <div style={{ background: '#0A0F1E', minHeight: '100vh', color: '#fff' }}
         className="flex items-center justify-center p-4">

      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style={{ background: 'radial-gradient(circle, #FF6B00, transparent)' }}></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl"
             style={{ background: 'radial-gradient(circle, #10B981, transparent)' }}></div>
      </div>

      <div className="w-full max-w-md relative z-10">

        {/* Back */}
        <Link href="/" className="inline-flex items-center gap-2 text-sm mb-6 hover:text-orange-400 transition-colors"
              style={{ color: 'rgba(255,255,255,0.5)' }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>

        {/* Card */}
        <div className="rounded-3xl p-8"
             style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>

          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                 style={{ background: 'linear-gradient(135deg,#FF6B00,#FF8C00)' }}>✂</div>
          </div>

          <h1 className="text-2xl font-black text-center mb-1">Welcome Back</h1>
          <p className="text-sm text-center mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Sign in to your TailorRide account
          </p>

          {/* Mode Toggle */}
          <div className="flex rounded-xl p-1 mb-6" style={{ background: 'rgba(255,255,255,0.05)' }}>
            {(['phone', 'email'] as const).map(m => (
              <button key={m} onClick={() => { setMode(m); setOtpSent(false); setError('') }}
                      className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
                      style={{
                        background: mode === m ? '#FF6B00' : 'transparent',
                        color: mode === m ? 'white' : 'rgba(255,255,255,0.5)',
                      }}>
                {m === 'phone' ? '📱 Phone OTP' : '📧 Email'}
              </button>
            ))}
          </div>

          {error && (
            <div className="rounded-xl p-3 mb-4 text-sm"
                 style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#FCA5A5' }}>
              {error}
            </div>
          )}

          {/* Phone OTP Login */}
          {mode === 'phone' && !otpSent && (
            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Mobile Number
              </label>
              <div className="flex gap-2 mb-4">
                <div className="px-3 py-3 rounded-xl text-sm flex-shrink-0"
                     style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  🇮🇳 +91
                </div>
                <input className="input-field flex-1" type="tel" maxLength={10}
                       placeholder="Enter 10-digit number"
                       value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ''))} />
              </div>
              <button onClick={sendOtp} disabled={loading}
                      className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 font-bold disabled:opacity-60">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Sending OTP...</> : 'Send OTP'}
              </button>
            </div>
          )}

          {/* OTP Verification */}
          {mode === 'phone' && otpSent && (
            <div>
              <div className="flex justify-center mb-2 text-3xl">
                <CheckCircle style={{ color: '#10B981' }} />
              </div>
              <p className="text-sm text-center mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>
                OTP sent to <strong>+91 {phone}</strong>
              </p>
              <div className="flex gap-2 justify-center mb-6">
                {otp.map((digit, i) => (
                  <input key={i} id={`otp-${i}`}
                         className="w-12 h-12 text-center text-xl font-bold rounded-xl outline-none transition-all"
                         style={{
                           background: 'rgba(255,255,255,0.06)',
                           border: digit ? '2px solid #FF6B00' : '2px solid rgba(255,255,255,0.1)',
                           color: 'white'
                         }}
                         maxLength={1} value={digit}
                         onChange={e => handleOtpChange(e.target.value, i)}
                         onKeyDown={e => {
                           if (e.key === 'Backspace' && !digit && i > 0)
                             document.getElementById(`otp-${i - 1}`)?.focus()
                         }} />
                ))}
              </div>
              <button onClick={handleLogin} disabled={otp.some(d => !d) || loading}
                      className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 font-bold disabled:opacity-60">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Verifying...</> : 'Verify & Login'}
              </button>
              <p className="text-center text-sm mt-4" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Didn't receive? <button onClick={() => setOtpSent(false)} className="hover:text-orange-400" style={{ color: '#FF6B00' }}>Resend OTP</button>
              </p>
            </div>
          )}

          {/* Email Login */}
          {mode === 'email' && (
            <div>
              <div className="mb-4">
                <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Email Address</label>
                <input className="input-field" type="email" placeholder="you@example.com"
                       value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="mb-5">
                <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Password</label>
                <div className="relative">
                  <input className="input-field pr-12" type={showPass ? 'text' : 'password'}
                         placeholder="Enter your password"
                         value={password} onChange={e => setPassword(e.target.value)} />
                  <button onClick={() => setShowPass(!showPass)}
                          className="absolute right-3 top-1/2 -translate-y-1/2"
                          style={{ color: 'rgba(255,255,255,0.4)' }}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="flex justify-end mb-5">
                <button className="text-xs hover:text-orange-400 transition-colors"
                        style={{ color: '#FF6B00' }}>
                  Forgot password?
                </button>
              </div>
              <button onClick={handleLogin} disabled={!email || !password || loading}
                      className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 font-bold disabled:opacity-60">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Logging in...</> : 'Login'}
              </button>
            </div>
          )}

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }}></div>
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>OR</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }}></div>
          </div>

          {/* Google Login */}
          <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl font-medium text-sm transition-all hover:bg-white/5"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          {/* Register link */}
          <p className="text-center text-sm mt-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
            New to TailorRide?{' '}
            <Link href="/auth/register" style={{ color: '#FF6B00' }} className="font-semibold hover:underline">
              Create Account
            </Link>
          </p>

          {/* Tailor login */}
          <p className="text-center text-xs mt-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Are you a tailor?{' '}
            <Link href="/tailor/join" style={{ color: '#10B981' }} className="hover:underline">
              Register as Tailor Partner →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
