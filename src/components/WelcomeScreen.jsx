export default function WelcomeScreen({ onStart }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        AI Skills Assessment
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mb-2">
        This assessment helps you understand your strengths and identify growth
        areas in AI understanding and usage. It's designed for personal
        development — not evaluation.
      </p>
      <p className="text-sm text-gray-400 mb-8">
        12 questions · ~5 minutes
      </p>
      <button
        onClick={onStart}
        className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-indigo-700 transition-colors cursor-pointer"
      >
        Start Assessment
      </button>
    </div>
  )
}
