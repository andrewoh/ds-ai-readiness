import { useState } from 'react'
import QuestionCard from './QuestionCard'
import ExposurePrompt from './ExposurePrompt'

export default function QuizFlow({ questions, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedOption, setSelectedOption] = useState(null)
  const [selectedExposure, setSelectedExposure] = useState(null)

  const question = questions[currentIndex]
  const progress = ((currentIndex) / questions.length) * 100
  const canProceed = selectedOption !== null && selectedExposure !== null

  function handleNext() {
    const answer = {
      questionId: question.id,
      category: question.category,
      weight: question.options[selectedOption].weight,
      maxWeight: Math.max(...question.options.map((o) => o.weight)),
      exposure: selectedExposure,
    }

    const newAnswers = [...answers, answer]

    if (currentIndex + 1 >= questions.length) {
      onComplete(newAnswers)
    } else {
      setAnswers(newAnswers)
      setCurrentIndex(currentIndex + 1)
      setSelectedOption(null)
      setSelectedExposure(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <QuestionCard
          question={question}
          selectedOption={selectedOption}
          onSelect={setSelectedOption}
        />

        {/* Exposure */}
        {selectedOption !== null && (
          <ExposurePrompt
            selectedExposure={selectedExposure}
            onSelect={setSelectedExposure}
          />
        )}

        {/* Next button */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              canProceed
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {currentIndex + 1 >= questions.length ? 'See Results' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}
