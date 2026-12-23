import { configureStore } from '@reduxjs/toolkit'
import { baseApi } from '../../shared/api'
import { notificationsReducer } from './notifications/notifications-slice'
import { apiErrorMiddleware } from './notifications/api-error-middleware'
export const store = configureStore({
  reducer: { [baseApi.reducerPath]: baseApi.reducer, notifications: notificationsReducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware, apiErrorMiddleware),
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
