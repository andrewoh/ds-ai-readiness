import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import QuizFlow from './components/QuizFlow'
import ResultsDashboard from './components/ResultsDashboard'
import { calculateCategoryScores, generateNarrative } from './lib/scoring'
import quizData from './data/quiz-data.json'

function App() {
  const [screen, setScreen] = useState('welcome')
  const [results, setResults] = useState(null)

  function handleQuizComplete(answers) {
    const categoryScores = calculateCategoryScores(answers)

    // Attach category names for narrative generation
    for (const cat of quizData.categories) {
      if (categoryScores[cat.id]) {
        categoryScores[cat.id].name = cat.name
      }
    }

    const narrative = generateNarrative(categoryScores)
    setResults({ categoryScores, narrative })
    setScreen('results')
  }

  if (screen === 'welcome') {
    return <WelcomeScreen onStart={() => setScreen('quiz')} />
  }

  if (screen === 'quiz') {
    return <QuizFlow questions={quizData.questions} onComplete={handleQuizComplete} />
  }

  if (screen === 'results') {
    return (
      <ResultsDashboard
        categoryScores={results.categoryScores}
        categories={quizData.categories}
        narrative={results.narrative}
        resources={quizData.resources}
      />
    )
  }
}

export default App
