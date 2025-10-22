'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

type Tab = 'commitments' | 'stats' | 'accountability' | 'notifications'

const motivationalQuotes = [
  "Control is needed, not weakness.",
  "You're winning one day at a time.",
  "Every moment of resistance makes you stronger.",
  "Freedom is earned in small victories.",
  "You are not your habit. You are your choices."
]

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('commitments')
  const [streak, setStreak] = useState(0)
  const [totalDays, setTotalDays] = useState(0)
  const [relapseCount, setRelapseCount] = useState(0)
  const [quote] = useState(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)])
  const [showRelapseConfirm, setShowRelapseConfirm] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load from localStorage
    if (typeof window !== 'undefined') {
      const savedStreak = localStorage.getItem('streak')
      const savedTotal = localStorage.getItem('totalDays')
      const savedRelapses = localStorage.getItem('relapseCount')
      const purchaseDate = localStorage.getItem('purchaseDate')

      if (savedStreak) setStreak(parseInt(savedStreak))
      if (savedTotal) setTotalDays(parseInt(savedTotal))
      if (savedRelapses) setRelapseCount(parseInt(savedRelapses))

      if (purchaseDate) {
        const days = Math.floor((Date.now() - new Date(purchaseDate).getTime()) / (1000 * 60 * 60 * 24))
        setTotalDays(days)
      }
    }
  }, [])

  const handleReportSlip = () => {
    setShowRelapseConfirm(true)
  }

  const confirmRelapse = () => {
    const newRelapseCount = relapseCount + 1
    setStreak(0)
    setRelapseCount(newRelapseCount)
    if (typeof window !== 'undefined') {
      localStorage.setItem('streak', '0')
      localStorage.setItem('relapseCount', newRelapseCount.toString())
    }
    setShowRelapseConfirm(false)
  }

  const addDay = () => {
    const newStreak = streak + 1
    setStreak(newStreak)
    if (typeof window !== 'undefined') {
      localStorage.setItem('streak', newStreak.toString())
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-white">Commit</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-8 text-center"
        >
          <p className="text-gray-400 text-lg italic mb-6">"{quote}"</p>

          <div className="mb-6">
            <div className="text-8xl font-bold text-accent mb-2">{streak}</div>
            <p className="text-2xl text-white font-semibold">Day Streak</p>
            {streak > 0 && (
              <p className="text-green-400 mt-2">You're winning! 🎉</p>
            )}
            {streak === 0 && totalDays > 0 && (
              <p className="text-orange-400 mt-2">Start fresh. You can do this.</p>
            )}
          </div>

          <div className="flex gap-4 justify-center mb-6">
            <button
              onClick={addDay}
              className="btn-primary"
            >
              ✓ I stayed strong today
            </button>
            <button
              onClick={handleReportSlip}
              className="bg-red-500/20 text-red-400 px-6 py-3 rounded-lg font-semibold hover:bg-red-500/30 transition-all duration-300"
            >
              Report Slip
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Progress to 30 days</span>
              <span>{Math.min(streak, 30)}/30</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-3">
              <motion.div
                className="bg-accent h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((streak / 30) * 100, 100)}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { id: 'commitments', label: 'Commitments', icon: '🎯' },
            { id: 'stats', label: 'Stats', icon: '📊' },
            { id: 'accountability', label: 'Accountability', icon: '👥' },
            { id: 'notifications', label: 'Notifications', icon: '🔔' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-accent text-white'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'commitments' && (
            <div className="card">
              <h2 className="text-2xl font-bold text-white mb-6">Your Commitment</h2>
              <div className="space-y-4">
                <div className="bg-white/5 rounded-xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {typeof window !== 'undefined' ? (JSON.parse(localStorage.getItem('surveyAnswers') || '{}')[1] || 'Your Addiction') : 'Your Addiction'}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Started tracking: {typeof window !== 'undefined' ? new Date(localStorage.getItem('purchaseDate') || Date.now()).toLocaleDateString() : new Date().toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-accent">{streak}</div>
                      <p className="text-gray-400 text-sm">days clean</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
                    <div>
                      <p className="text-gray-400 text-sm">Total Days</p>
                      <p className="text-2xl font-bold text-white">{totalDays}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Relapses</p>
                      <p className="text-2xl font-bold text-red-400">{relapseCount}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Success Rate</p>
                      <p className="text-2xl font-bold text-green-400">
                        {totalDays > 0 ? Math.round(((totalDays - relapseCount) / totalDays) * 100) : 100}%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="card">
              <h2 className="text-2xl font-bold text-white mb-6">Statistics</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Weekly Progress</h3>
                  <div className="space-y-3">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                      <div key={day} className="flex items-center gap-3">
                        <span className="text-gray-400 w-12">{day}</span>
                        <div className="flex-1 bg-white/10 rounded-full h-8">
                          <motion.div
                            className="bg-accent h-8 rounded-full flex items-center justify-end pr-3"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.random() * 100}%` }}
                            transition={{ delay: idx * 0.1 }}
                          >
                            <span className="text-white text-sm font-semibold">
                              {Math.floor(Math.random() * 24)}h
                            </span>
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Milestones</h3>
                  <div className="space-y-4">
                    {[
                      { days: 7, label: '1 Week', achieved: streak >= 7 },
                      { days: 14, label: '2 Weeks', achieved: streak >= 14 },
                      { days: 30, label: '1 Month', achieved: streak >= 30 },
                      { days: 90, label: '3 Months', achieved: streak >= 90 },
                      { days: 365, label: '1 Year', achieved: streak >= 365 }
                    ].map((milestone) => (
                      <div key={milestone.days} className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          milestone.achieved ? 'bg-green-500' : 'bg-white/10'
                        }`}>
                          {milestone.achieved ? '✓' : '○'}
                        </div>
                        <div>
                          <p className={`font-semibold ${milestone.achieved ? 'text-white' : 'text-gray-400'}`}>
                            {milestone.label}
                          </p>
                          <p className="text-sm text-gray-500">{milestone.days} days</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'accountability' && (
            <div className="card">
              <h2 className="text-2xl font-bold text-white mb-6">Accountability Partner</h2>
              <div className="bg-white/5 rounded-xl p-8 text-center">
                <div className="text-6xl mb-4">👥</div>
                <h3 className="text-xl font-semibold text-white mb-2">Connect with a Partner</h3>
                <p className="text-gray-400 mb-6">
                  Share your journey with someone who understands. Accountability doubles your chances of success.
                </p>
                <button className="btn-primary">
                  Find an Accountability Partner
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h2 className="text-2xl font-bold text-white mb-6">Notifications</h2>
              <div className="space-y-4">
                {[
                  { time: '8:00 AM', message: 'Take control again today.', type: 'morning' },
                  { time: '12:00 PM', message: 'How are you doing? Stay strong.', type: 'midday' },
                  { time: '10:00 PM', message: 'Did you win or slip today?', type: 'evening' }
                ].map((notif, idx) => (
                  <div key={idx} className="bg-white/5 rounded-xl p-6 flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold mb-1">{notif.message}</p>
                      <p className="text-gray-400 text-sm">{notif.time} daily</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Relapse Confirmation Modal */}
      {showRelapseConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center px-6 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card max-w-md w-full text-center"
          >
            <div className="text-6xl mb-4">⚠️</div>
            <h3 className="text-2xl font-bold text-white mb-4">Are you sure?</h3>
            <p className="text-gray-400 mb-6">
              Reporting a slip will reset your streak. Remember, one slip doesn't define you. Get back up.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowRelapseConfirm(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={confirmRelapse}
                className="flex-1 bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-all"
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
