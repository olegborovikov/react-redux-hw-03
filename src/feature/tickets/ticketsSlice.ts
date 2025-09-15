import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from '@reduxjs/toolkit'
import type { Ticket } from '@/shared/types/ticket'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export const fetchTickets = createAsyncThunk<Ticket[]>(
  'tickets/fetch',
  async () => {
    const res = await fetch(`${API_URL}/tickets`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return (await res.json()) as Ticket[]
  }
)

const ticketsAdapter = createEntityAdapter<Ticket>()

const initialState = ticketsAdapter.getInitialState({
  loading: false,
  error: null as string | null,
  visibleCount: 2,
})

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    showMore(state) {
      state.visibleCount += 2
    },
    resetVisible(state) {
      state.visibleCount = 2
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.loading = false
        ticketsAdapter.setAll(state, action.payload)
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Failed to fetch'
      })
  },
})

export const { showMore, resetVisible } = ticketsSlice.actions
export default ticketsSlice.reducer

// селекторы
export const ticketsSelectors = ticketsAdapter.getSelectors<{
  tickets: typeof initialState
}>((state) => state.tickets)
