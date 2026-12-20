import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const emptySplitApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080',
    credentials: 'include', // Automatically sends HttpOnly cookies to Spring Boot
  }),
  endpoints: () => ({}),
});
    