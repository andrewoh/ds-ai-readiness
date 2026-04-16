const CLASSIFICATION_COLORS = {
  'Strong': 'bg-green-500',
  'Developing': 'bg-yellow-500',
  'Needs Attention': 'bg-red-500',
}

const CLASSIFICATION_TEXT_COLORS = {
  'Strong': 'text-green-700',
  'Developing': 'text-yellow-700',
  'Needs Attention': 'text-red-700',
}

export default function CategoryBreakdown({ categoryScores, categories }) {
  return (
    <div className="space-y-4">
      {categories.map((cat) => {
        const score = categoryScores[cat.id]
        if (!score) return null
        return (
          <div key={cat.id}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">{cat.name}</span>
              <span className={`text-sm font-medium ${CLASSIFICATION_TEXT_COLORS[score.classification]}`}>
                {score.percentage}% — {score.classification}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${CLASSIFICATION_COLORS[score.classification]}`}
                style={{ width: `${score.percentage}%` }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
