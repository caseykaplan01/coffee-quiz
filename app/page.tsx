'use client'

import { useState } from 'react'

type Personality = 'bold' | 'cozy' | 'sweet' | 'health'

interface Answer {
  text: string
  icon: string
  personality: Personality
}

interface Question {
  question: string
  answers: Answer[]
}

const questions: Question[] = [
  {
    question: "It's Friday night. What are you watching?",
    answers: [
      { text: "An intense thriller that keeps me on edge", icon: "🎬", personality: "bold" },
      { text: "A comforting sitcom I've seen 100 times", icon: "📺", personality: "cozy" },
      { text: "A romantic comedy with a happy ending", icon: "💕", personality: "sweet" },
      { text: "A documentary about nature or wellness", icon: "🌍", personality: "health" },
    ],
  },
  {
    question: "Pick your ideal vacation destination:",
    answers: [
      { text: "Skydiving in New Zealand", icon: "🪂", personality: "bold" },
      { text: "A cozy cabin in the mountains", icon: "🏔️", personality: "cozy" },
      { text: "Paris - the city of lights and pastries", icon: "🗼", personality: "sweet" },
      { text: "A yoga retreat in Bali", icon: "🧘", personality: "health" },
    ],
  },
  {
    question: "What's your go-to breakfast?",
    answers: [
      { text: "Whatever's fast - I've got places to be", icon: "⚡", personality: "bold" },
      { text: "Pancakes and bacon, the classic combo", icon: "🥞", personality: "cozy" },
      { text: "French toast with extra syrup", icon: "🍯", personality: "sweet" },
      { text: "Avocado toast and a green smoothie", icon: "🥑", personality: "health" },
    ],
  },
  {
    question: "Your friend describes you as:",
    answers: [
      { text: "Adventurous and always up for anything", icon: "🚀", personality: "bold" },
      { text: "Reliable and great to hang out with", icon: "🤗", personality: "cozy" },
      { text: "Fun-loving and a total sweetheart", icon: "🌸", personality: "sweet" },
      { text: "Health-conscious and balanced", icon: "☯️", personality: "health" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { text: "Super speed - no time to waste!", icon: "💨", personality: "bold" },
      { text: "Time travel - to relive the good moments", icon: "⏰", personality: "cozy" },
      { text: "Mind reading - to know who likes me", icon: "🔮", personality: "sweet" },
      { text: "Healing - to help myself and others", icon: "✨", personality: "health" },
    ],
  },
]

const results: Record<Personality, { name: string; tagline: string; coffee: string; icon: string }> = {
  bold: {
    name: "Bold Adventurer",
    tagline: "You live for intensity",
    coffee: "Double Espresso",
    icon: "⚡",
  },
  cozy: {
    name: "Cozy Classic",
    tagline: "Comfort in every cup",
    coffee: "Medium Roast Drip",
    icon: "🏠",
  },
  sweet: {
    name: "Sweet Enthusiast",
    tagline: "Life's too short for bitter",
    coffee: "Caramel Latte",
    icon: "🍬",
  },
  health: {
    name: "Health Nut",
    tagline: "Wellness in every sip",
    coffee: "Oat Milk Americano",
    icon: "🌿",
  },
}

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Personality[]>([])
  const [showResult, setShowResult] = useState(false)

  const handleAnswer = (personality: Personality) => {
    const newAnswers = [...answers, personality]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const calculateResult = (): Personality => {
    const counts: Record<Personality, number> = { bold: 0, cozy: 0, sweet: 0, health: 0 }
    answers.forEach((answer) => {
      counts[answer]++
    })

    const maxCount = Math.max(...Object.values(counts))
    const tieBreaker: Personality[] = ['bold', 'cozy', 'sweet', 'health']

    for (const personality of tieBreaker) {
      if (counts[personality] === maxCount) {
        return personality
      }
    }
    return 'bold'
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
  }

  if (showResult) {
    const result = results[calculateResult()]
    return (
      <div className="quiz-container">
        <div className="result-container">
          <div className="result-icon">{result.icon}</div>
          <h1 className="result-personality">{result.name}</h1>
          <p className="result-tagline">"{result.tagline}"</p>
          <p className="result-coffee-label">Your perfect coffee</p>
          <p className="result-coffee">{result.coffee}</p>
          <button className="restart-button" onClick={restartQuiz}>
            Take Quiz Again
          </button>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Coffee Personality Quiz</h1>
      <p className="quiz-subtitle">Answer 5 questions to find your perfect brew</p>

      <p className="question-text">{question.question}</p>

      <div className="answers-list">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            className="answer-button"
            onClick={() => handleAnswer(answer.personality)}
          >
            <span className="answer-icon">{answer.icon}</span>
            {answer.text}
          </button>
        ))}
      </div>

      <div className="progress-container">
        {questions.map((_, index) => (
          <div
            key={index}
            className={`progress-dot ${
              index === currentQuestion ? 'active' : index < currentQuestion ? 'completed' : ''
            }`}
          />
        ))}
      </div>
    </div>
  )
}
