'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Login() {
  const router = useRouter()
  const [quote] = useState([
    "The chains of habit are too weak to be felt until they are too strong to be broken.",
    "Every moment is a fresh beginning.",
    "You are stronger than your urges.",
    "Freedom is one decision away."
  ][Math.floor(Math.random() * 4)])

  const handleLogin = (method: string) => {
    // Simulate login - in production, this would integrate with Firebase Auth
    localStorage.setItem('authenticated', 'true')
    router.push('/survey')
  }

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card space-y-8"
        >
          {/* Logo/Title */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-2">Commit</h1>
            <p className="text-gray-400 text-sm italic">"{quote}"</p>
          </div>

          {/* Login Options */}
          <div className="space-y-4">
            <button
              onClick={() => handleLogin('phone')}
              className="w-full bg-white/10 backdrop-blur-lg border border-white/20 text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Continue with Phone
            </button>

            <button
              onClick={() => handleLogin('google')}
              className="w-full bg-white text-black px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          </div>

          {/* Privacy Note */}
          <p className="text-center text-xs text-gray-500">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </motion.div>

        {/* Bottom Quote Animation */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-center text-gray-400 mt-8 text-sm"
        >
          Your journey to freedom starts here
        </motion.p>
      </div>
    </div>
  )
}
