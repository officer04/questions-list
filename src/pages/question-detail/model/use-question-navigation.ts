import { useNavigate } from 'react-router-dom'
import {
  useGetPublicQuestionsQuery,
  useLazyGetPublicQuestionsQuery,
} from '../../../entities/question'
import type { QuestionNavigationParams } from './types'

export function useQuestionNavigation({ id, validId, query, search }: QuestionNavigationParams) {
  const navigate = useNavigate()
  const { currentData: list, isFetching } = useGetPublicQuestionsQuery(query, { skip: !validId })
  const [loadPage, { isFetching: isNavigating }] = useLazyGetPublicQuestionsQuery()
  const index = list?.data.findIndex((item) => item.id === id) ?? -1
  const previousId = index > 0 ? list?.data[index - 1]?.id : undefined
  const nextId = index >= 0 ? list?.data[index + 1]?.id : undefined
  const page = list?.page ?? query.page ?? 1
  const canLoadPrevious = index === 0 && page > 1
  const canLoadNext =
    !!list && index >= 0 && index === list.data.length - 1 && page * list.limit < list.total

  async function goToPage(direction: -1 | 1) {
    if (isFetching || isNavigating || !(direction === -1 ? canLoadPrevious : canLoadNext)) return
    const nextPage = page + direction
    try {
      const result = await loadPage({ ...query, page: nextPage }, true).unwrap()
      const question = direction === -1 ? result.data.at(-1) : result.data[0]
      if (!question) return
      const params = new URLSearchParams(search)
      params.set('page', String(nextPage))
      navigate(`/questions/${question.id}?${params.toString()}`)
    } catch {
      // Ошибки запроса отображает общий middleware уведомлений.
    }
  }

  return { previousId, nextId, canLoadPrevious, canLoadNext, goToPage, isNavigating }
}
