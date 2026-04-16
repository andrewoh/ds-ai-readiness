import { describe, it, expect } from 'vitest'
import {
  calculateCategoryScores,
  classifyCategory,
  getExposureQuadrant,
  generateNarrative,
} from '../src/lib/scoring.js'

describe('classifyCategory', () => {
  it('returns "Strong" for scores >= 75', () => {
    expect(classifyCategory(75)).toBe('Strong')
    expect(classifyCategory(100)).toBe('Strong')
  })
  it('returns "Developing" for scores 50-74', () => {
    expect(classifyCategory(50)).toBe('Developing')
    expect(classifyCategory(74)).toBe('Developing')
  })
  it('returns "Needs Attention" for scores < 50', () => {
    expect(classifyCategory(0)).toBe('Needs Attention')
    expect(classifyCategory(49)).toBe('Needs Attention')
  })
})

describe('getExposureQuadrant', () => {
  it('returns "proven-strength" for high score + high exposure', () => {
    expect(getExposureQuadrant(80, 'regularly')).toBe('proven-strength')
  })
  it('returns "blind-spot" for low score + high exposure', () => {
    expect(getExposureQuadrant(30, 'regularly')).toBe('blind-spot')
  })
  it('returns "good-instincts" for high score + low exposure', () => {
    expect(getExposureQuadrant(80, 'rarely')).toBe('good-instincts')
  })
  it('returns "expected-gap" for low score + low exposure', () => {
    expect(getExposureQuadrant(30, 'rarely')).toBe('expected-gap')
  })
})

describe('calculateCategoryScores', () => {
  it('calculates percentage score per category', () => {
    const answers = [
      { questionId: 'q1', category: 'practical-usage', weight: 5, maxWeight: 5, exposure: 'regularly' },
      { questionId: 'q2', category: 'practical-usage', weight: 3, maxWeight: 5, exposure: 'occasionally' },
      { questionId: 'q3', category: 'practical-usage', weight: 1, maxWeight: 5, exposure: 'rarely' },
    ]
    const scores = calculateCategoryScores(answers)
    expect(scores['practical-usage'].percentage).toBe(60)
    expect(scores['practical-usage'].classification).toBe('Developing')
  })

  it('determines dominant exposure level per category', () => {
    const answers = [
      { questionId: 'q1', category: 'practical-usage', weight: 5, maxWeight: 5, exposure: 'regularly' },
      { questionId: 'q2', category: 'practical-usage', weight: 3, maxWeight: 5, exposure: 'regularly' },
      { questionId: 'q3', category: 'practical-usage', weight: 1, maxWeight: 5, exposure: 'rarely' },
    ]
    const scores = calculateCategoryScores(answers)
    expect(scores['practical-usage'].dominantExposure).toBe('regularly')
  })
})

describe('generateNarrative', () => {
  it('flags blind spots for low score + high exposure', () => {
    const categoryScores = {
      'practical-usage': {
        name: 'Practical Usage',
        percentage: 30,
        classification: 'Needs Attention',
        dominantExposure: 'regularly',
        quadrant: 'blind-spot',
      },
    }
    const narrative = generateNarrative(categoryScores)
    expect(narrative).toContain('priority')
    expect(narrative).toContain('Practical Usage')
  })

  it('celebrates proven strengths', () => {
    const categoryScores = {
      'tooling': {
        name: 'Tooling',
        percentage: 90,
        classification: 'Strong',
        dominantExposure: 'regularly',
        quadrant: 'proven-strength',
      },
    }
    const narrative = generateNarrative(categoryScores)
    expect(narrative).toContain('Tooling')
    expect(narrative).toContain('strong')
  })
})
