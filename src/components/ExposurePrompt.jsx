const EXPOSURE_OPTIONS = [
  { value: 'rarely', label: 'Rarely or never' },
  { value: 'occasionally', label: 'Occasionally' },
  { value: 'regularly', label: 'Regularly' },
]

export default function ExposurePrompt({ selectedExposure, onSelect }) {
  return (
    <div className="mt-8 pt-6 border-t border-gray-200">
      <p className="text-sm font-medium text-gray-700 mb-3">
        How often do you do this type of work?
      </p>
      <div className="flex gap-3">
        {EXPOSURE_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              selectedExposure === option.value
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
