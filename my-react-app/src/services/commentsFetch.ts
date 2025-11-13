import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const commentsApi = createApi({
    reducerPath: "commentsApi",
    baseQuery: fetchBaseQuery({ baseUrl: "https://digi-api.com/api/v1/digimon" }),
    endpoints: (builder) => ({
        setCommentsApi: builder.query({
            query: (limit) => `?pageSize=${limit}`,
        })
    })
})

export const { useSetCommentsApiQuery } = commentsApi