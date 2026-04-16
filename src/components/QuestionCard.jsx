export default function QuestionCard({ question, selectedOption, onSelect }) {
  return (
    <div>
      {question.scenario && (
        <div className="bg-gray-100 rounded-lg p-4 mb-6 text-sm text-gray-700 leading-relaxed">
          {question.scenario}
        </div>
      )}
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        {question.prompt}
      </h2>
      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-colors cursor-pointer ${
              selectedOption === index
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="text-gray-800">{option.text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
