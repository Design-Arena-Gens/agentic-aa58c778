'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

const questions = [
  { id: 1, text: "What habit do you want to quit?", type: "text", placeholder: "e.g., Pornography, Smoking, Social Media..." },
  { id: 2, text: "Since when have you had this habit?", type: "text", placeholder: "e.g., 5 years, Since college..." },
  { id: 3, text: "Do you get frustrated with yourself afterwards?", type: "choice", options: ["Yes, always", "Sometimes", "Rarely"] },
  { id: 4, text: "How many times have you tried to quit?", type: "text", placeholder: "e.g., 10 times, Too many to count..." },
  { id: 5, text: "Could you tell your parents about this habit?", type: "choice", options: ["No, never", "Maybe", "Yes"] },
  { id: 6, text: "If this habit continues for 1 more year, what will break?", type: "text", placeholder: "Be honest with yourself..." },
]

export default function Survey() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [showMirror, setShowMirror] = useState(false)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [currentQuestion])

  const handleNext = () => {
    if (!currentAnswer.trim()) return

    const newAnswers = { ...answers, [questions[currentQuestion].id]: currentAnswer }
    setAnswers(newAnswers)
    setCurrentAnswer('')

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Save to localStorage
      localStorage.setItem('surveyAnswers', JSON.stringify(newAnswers))
      setShowMirror(true)
    }
  }

  const handleChoice = (choice: string) => {
    setCurrentAnswer(choice)
  }

  useEffect(() => {
    if (currentAnswer && questions[currentQuestion].type === 'choice') {
      setTimeout(handleNext, 500)
    }
  }, [currentAnswer])

  if (showMirror) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full card text-center space-y-8"
        >
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-3xl font-bold text-white leading-relaxed">
            You think you're in control, but your habit is controlling you.
          </h2>
          <p className="text-gray-400 text-lg">
            Every day you wait is another day stolen from your potential.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/pricing')}
            className="btn-primary text-xl px-12 py-4 mt-8"
          >
            Buy Your Freedom Plan
          </motion.button>
        </motion.div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-6">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <motion.div
              className="bg-accent h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Chat Messages */}
        <div className="space-y-4 mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card"
            >
              <p className="text-white text-xl mb-6">{question.text}</p>

              {question.type === 'text' ? (
                <div className="space-y-4">
                  <input
                    ref={inputRef}
                    type="text"
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleNext()}
                    placeholder={question.placeholder}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
                  />
                  <button
                    onClick={handleNext}
                    disabled={!currentAnswer.trim()}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {question.options?.map((option, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleChoice(option)}
                      className={`w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white text-left hover:bg-white/20 transition-all ${
                        currentAnswer === option ? 'bg-accent border-accent' : ''
                      }`}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Previous Answers */}
        {Object.keys(answers).length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 text-sm"
          >
            <p>Previous: {answers[questions[currentQuestion - 1]?.id]}</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
