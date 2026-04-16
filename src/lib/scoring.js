export function classifyCategory(percentage) {
  if (percentage >= 75) return 'Strong'
  if (percentage >= 50) return 'Developing'
  return 'Needs Attention'
}

export function getExposureQuadrant(percentage, exposure) {
  const highScore = percentage >= 50
  const highExposure = exposure === 'regularly' || exposure === 'occasionally'

  if (highScore && highExposure) return 'proven-strength'
  if (!highScore && highExposure) return 'blind-spot'
  if (highScore && !highExposure) return 'good-instincts'
  return 'expected-gap'
}

export function calculateCategoryScores(answers) {
  const grouped = {}

  for (const answer of answers) {
    if (!grouped[answer.category]) {
      grouped[answer.category] = { earned: 0, max: 0, exposures: [] }
    }
    grouped[answer.category].earned += answer.weight
    grouped[answer.category].max += answer.maxWeight
    grouped[answer.category].exposures.push(answer.exposure)
  }

  const scores = {}

  for (const [category, data] of Object.entries(grouped)) {
    const percentage = Math.round((data.earned / data.max) * 100)
    const dominantExposure = getDominantExposure(data.exposures)
    const classification = classifyCategory(percentage)
    const quadrant = getExposureQuadrant(percentage, dominantExposure)

    scores[category] = {
      percentage,
      classification,
      dominantExposure,
      quadrant,
    }
  }

  return scores
}

function getDominantExposure(exposures) {
  const counts = {}
  for (const e of exposures) {
    counts[e] = (counts[e] || 0) + 1
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]
}

export function generateNarrative(categoryScores) {
  const sections = []

  const sorted = Object.entries(categoryScores).sort(
    (a, b) => b[1].percentage - a[1].percentage
  )

  for (const [categoryId, data] of sorted) {
    const name = data.name || categoryId

    if (data.quadrant === 'blind-spot') {
      sections.push(
        `In ${name}, you scored low despite regular exposure — this is a priority area to address. You may be applying practices that need updating.`
      )
    } else if (data.quadrant === 'proven-strength') {
      sections.push(
        `You demonstrate strong, practiced skills in ${name}. This is a proven strength backed by regular experience.`
      )
    } else if (data.quadrant === 'good-instincts') {
      sections.push(
        `You scored well in ${name} but report low exposure — you have good instincts here. Seek opportunities to apply this knowledge in practice.`
      )
    } else {
      sections.push(
        `${name} is an expected growth area — you reported low exposure and there's room to build foundational knowledge here.`
      )
    }
  }

  return sections.join('\n\n')
}
