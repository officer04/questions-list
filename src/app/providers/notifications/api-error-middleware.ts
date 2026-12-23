import { isRejectedWithValue } from '@reduxjs/toolkit'
import type { Middleware } from '@reduxjs/toolkit'
import { baseApi } from '../../../shared/api'
import { addWarning } from './notifications-slice'

function errorMessage(payload: unknown) {
  if (!payload || typeof payload !== 'object' || !('status' in payload)) {
    return 'Не удалось выполнить запрос к серверу.'
  }
  const status = payload.status
  if (status === 'FETCH_ERROR')
    return 'Не удалось связаться с сервером. Проверьте подключение к интернету.'
  if (status === 'TIMEOUT_ERROR') return 'Сервер не ответил вовремя.'
  if (status === 401) return 'Для выполнения запроса необходимо войти в аккаунт.'
  if (status === 403) return 'Нет доступа к запрошенным данным.'
  if (status === 404) return 'Запрошенные данные не найдены.'
  if (status === 429) return 'Слишком много запросов. Подождите немного.'
  if (typeof status === 'number' && status >= 500)
    return 'Ошибка сервера. Данные временно недоступны.'
  return typeof status === 'number'
    ? `Не удалось выполнить запрос. Код ошибки: ${status}.`
    : 'Не удалось обработать ответ сервера.'
}

export const apiErrorMiddleware: Middleware =
  ({ dispatch }) =>
  (next) =>
  (action) => {
    const result = next(action)
    if (isRejectedWithValue(action) && action.type.startsWith(`${baseApi.reducerPath}/`)) {
      dispatch(addWarning(errorMessage(action.payload)))
    }
    return result
  }
