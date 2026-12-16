import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Order } from './types'

export const salesApi = createApi({
  reducerPath: 'salesApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.BASE_URL }),
  endpoints: (builder) => ({
    getSales: builder.query<Order[], void>({
      query: () => 'data/sales.json',
    }),
  }),
})

export const { useGetSalesQuery } = salesApi
