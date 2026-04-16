export default function ResourceList({ resources, categoryScores }) {
  const relevantResources = resources
    .filter((r) => {
      const score = categoryScores[r.category]
      return score && score.classification !== 'Strong'
    })
    .sort((a, b) => {
      const aQuadrant = categoryScores[a.category]?.quadrant
      const bQuadrant = categoryScores[b.category]?.quadrant
      if (aQuadrant === 'blind-spot' && bQuadrant !== 'blind-spot') return -1
      if (bQuadrant === 'blind-spot' && aQuadrant !== 'blind-spot') return 1
      return (a.priority || 99) - (b.priority || 99)
    })

  if (relevantResources.length === 0) {
    return (
      <p className="text-gray-500">
        You scored strong across all categories. Keep it up!
      </p>
    )
  }

  return (
    <div className="space-y-3">
      {relevantResources.map((resource, index) => {
        const isBlindSpot = categoryScores[resource.category]?.quadrant === 'blind-spot'
        return (
          <a
            key={index}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 rounded-lg border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
          >
            <div className="flex items-start gap-3">
              {isBlindSpot && (
                <span className="shrink-0 bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded">
                  Start here
                </span>
              )}
              <div>
                <h4 className="font-medium text-gray-900">{resource.title}</h4>
                <p className="text-sm text-gray-500 mt-1">{resource.description}</p>
              </div>
            </div>
          </a>
        )
      })}
    </div>
  )
}
