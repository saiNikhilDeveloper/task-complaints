import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const complaintApi = createApi({
    reducerPath: "complaintApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/complaints/",
        prepareHeaders: (headers) => {
            const token = localStorage.getItem("token");
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }
            return headers;
        }
    }),

    endpoints: (builder) => ({
        raiseComplaint: builder.mutation({
            query: (data) => ({
                url: "/",
                method: "POST",
                body: data
            })
        }),

        getMyComplaints: builder.query({
            query: () => "my"
        }),

        updateTaskProgress: builder.mutation({
            query: ({ id, progress, status }) => ({
                url: `progress/${id}`,
                method: "PUT",
                body: { progress, status }
            })
        })
    })
});

export const {
    useRaiseComplaintMutation,
    useGetMyComplaintsQuery,
    useUpdateTaskProgressMutation
} = complaintApi;