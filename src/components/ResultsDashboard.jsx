import ScoreChart from './ScoreChart'
import CategoryBreakdown from './CategoryBreakdown'
import NarrativeSummary from './NarrativeSummary'
import ResourceList from './ResourceList'

export default function ResultsDashboard({
  categoryScores,
  categories,
  narrative,
  resources,
}) {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Results</h1>
        <p className="text-gray-500 mb-8">
          Here's a breakdown of your AI skills profile.
        </p>

        <section className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Skills Profile
          </h2>
          <ScoreChart categoryScores={categoryScores} categories={categories} />
        </section>

        <section className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Category Scores
          </h2>
          <CategoryBreakdown
            categoryScores={categoryScores}
            categories={categories}
          />
        </section>

        <section className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Insights
          </h2>
          <NarrativeSummary narrative={narrative} />
        </section>

        <section className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Recommended Resources
          </h2>
          <ResourceList
            resources={resources}
            categoryScores={categoryScores}
          />
        </section>

        <div className="text-center mt-8">
          <button
            onClick={() => window.location.reload()}
            className="text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
          >
            Retake Assessment
          </button>
        </div>
      </div>
    </div>
  )
}
