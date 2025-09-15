import { configureStore } from '@reduxjs/toolkit'
import ticketsReducer from '@/feature/tickets/ticketsSlice'

export const store = configureStore({
  reducer: { tickets: ticketsReducer },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
