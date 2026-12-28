import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
export function positiveInteger(value: string | null, fallback: number) {
  const n = Number(value)
  return Number.isSafeInteger(n) && n > 0 ? n : fallback
}
export function numericList(value: string | null, max = Number.MAX_SAFE_INTEGER) {
  return [
    ...new Set(
      (value ?? '')
        .split(',')
        .filter((v) => /^\d+$/.test(v))
        .map(Number)
        .filter((n) => n > 0 && n <= max),
    ),
  ]
}
export function useQuestionFilters(limit: number) {
  const [params, setParams] = useSearchParams()
  const page = positiveInteger(params.get('page'), 1)
  const title = params.get('title') ?? ''
  const skills = numericList(params.get('skills')).map(String)
  const complexity = numericList(params.get('complexity'), 10)
  const rate = numericList(params.get('rate'), 5)
  const specializationId = params.has('specializationId')
    ? positiveInteger(params.get('specializationId'), 0) || undefined
    : undefined
  const update = useCallback(
    (key: string, value: string, replace = false) => {
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          if (value) next.set(key, value)
          else next.delete(key)
          if (key !== 'page') next.delete('page')
          return next
        },
        { replace },
      )
    },
    [setParams],
  )
  function reset() {
    setParams((previous) => {
      const next = new URLSearchParams(previous)
      for (const key of ['title', 'skills', 'complexity', 'rate', 'specializationId', 'page'])
        next.delete(key)
      return next
    })
  }
  return {
    toggleSkill(id: number) {
      const values = skills.map(Number)
      update(
        'skills',
        (values.includes(id) ? values.filter((value) => value !== id) : [...values, id]).join(','),
      )
    },
    toggleRate(value: number) {
      update(
        'rate',
        (rate.includes(value) ? rate.filter((item) => item !== value) : [...rate, value]).join(','),
      )
    },
    selectSpecialization(id: number) {
      update('specializationId', specializationId === id ? '' : String(id))
    },
    toggleComplexity(values: number[]) {
      const selected = values.every((value) => complexity.includes(value))
      update(
        'complexity',
        (selected
          ? complexity.filter((value) => !values.includes(value))
          : [...new Set([...complexity, ...values])]
        ).join(','),
      )
    },
    page,
    title,
    skills,
    complexity,
    rate,
    specializationId,
    update,
    reset,
    query: {
      page,
      limit,
      title: title || undefined,
      skills: skills.length ? skills : undefined,
      complexity: complexity.length ? complexity : undefined,
      rate: rate.length ? rate : undefined,
      specializationId,
    },
  }
}
