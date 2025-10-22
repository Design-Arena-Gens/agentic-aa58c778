'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const plans = [
  {
    name: "Freedom Starter",
    price: "₹599",
    originalPrice: "₹1199",
    features: [
      "30-day commitment tracking",
      "Daily motivational push notifications",
      "Progress analytics & graphs",
      "Relapse tracking & recovery",
      "Personal accountability dashboard"
    ],
    popular: false
  },
  {
    name: "Total Control",
    price: "₹2999",
    originalPrice: "₹5999",
    features: [
      "Everything in Freedom Starter",
      "1-year commitment tracking",
      "AI-powered insights & patterns",
      "Accountability partner system",
      "Priority support",
      "Advanced streak rewards",
      "Custom goal setting"
    ],
    popular: true
  }
]

export default function Pricing() {
  const router = useRouter()
  const [selectedPlan, setSelectedPlan] = useState(1)

  const handlePurchase = (planIndex: number) => {
    // Simulate payment - in production, integrate with Razorpay
    localStorage.setItem('userPlan', JSON.stringify(plans[planIndex]))
    localStorage.setItem('purchaseDate', new Date().toISOString())
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen gradient-bg py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            Choose Your Freedom Plan
          </h1>
          <p className="text-gray-400 text-xl">
            Invest in yourself. Your future depends on it.
          </p>

          {/* Limited Offer Banner */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mt-6 bg-accent px-6 py-3 rounded-full"
          >
            <p className="text-white font-semibold">
              🔥 50% OFF for the first 100 users only!
            </p>
          </motion.div>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className={`card relative ${
                plan.popular ? 'ring-2 ring-accent scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent px-6 py-2 rounded-full">
                  <p className="text-white font-semibold text-sm">MOST POPULAR</p>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-gray-500 line-through text-lg">{plan.originalPrice}</span>
                  <span className="text-5xl font-bold text-accent">{plan.price}</span>
                </div>
                <p className="text-green-400 text-sm font-semibold">Save 50%</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handlePurchase(index)}
                className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'btn-primary'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Unlock My Freedom
              </button>
            </motion.div>
          ))}
        </div>

        {/* Trust Signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center space-y-6"
        >
          <div className="flex justify-center gap-8 text-gray-400 flex-wrap">
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Privacy Protected</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              <span>Trusted by 1000+ users</span>
            </div>
          </div>

          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            The cost of staying in your addiction is far greater than the price of freedom.
            Every day you wait costs you peace, relationships, and self-respect.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
