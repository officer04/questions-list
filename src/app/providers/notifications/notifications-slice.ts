import { createSlice, nanoid } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Notification } from './types'

const initialState: Notification[] = []

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addWarning: {
      prepare: (message: string) => ({ payload: { id: nanoid(), message } }),
      reducer(state, { payload }: PayloadAction<Notification>) {
        if (state.some((item) => item.message === payload.message)) return
        state.push(payload)
      },
    },
    dismissWarning(state, { payload }: PayloadAction<string>) {
      return state.filter((item) => item.id !== payload)
    },
  },
})

export const { addWarning, dismissWarning } = notificationsSlice.actions
export const notificationsReducer = notificationsSlice.reducer
