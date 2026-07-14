import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const managerApi = createApi({
    reducerPath: "managerApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/manager/",
        prepareHeaders: (headers) => {
            const token = localStorage.getItem("token");
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }
            return headers;
        },
    }),

    endpoints: (builder) => ({
        getComplaints: builder.query({
            query: () => "complaints",
        }),

        replyComplaint: builder.mutation({
            query: ({ id, reply, status, priority, progress, dueDate }) => ({
                url: `reply/${id}`,
                method: "PUT",
                body: {
                    reply,
                    status,
                    priority,
                    progress,
                    dueDate,
                },
            }),
        }),

        createTask: builder.mutation({
            query: (taskData) => ({
                url: "task",
                method: "POST",
                body: taskData,
            }),
        }),
    }),
});

export const {
    useGetComplaintsQuery,
    useReplyComplaintMutation,
    useCreateTaskMutation,
} = managerApi;