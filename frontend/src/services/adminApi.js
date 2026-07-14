import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const adminApi = createApi({

    reducerPath: "adminApi",

    baseQuery: fetchBaseQuery({

        baseUrl: "http://localhost:5000/api/admin/",

        prepareHeaders: (headers) => {

            const token = localStorage.getItem("token");

            if(token){

                headers.set("Authorization",`Bearer ${token}`);

            }

            return headers;

        }

    }),

    endpoints:(builder)=>({

        getEmployees:builder.query({

            query:()=> "employees"

        }),

        getManagers:builder.query({

            query:()=> "managers"

        }),

        getComplaints:builder.query({

            query:()=> "complaints"

        }),

        addManager:builder.mutation({

            query:(data)=>({

                url:"manager",

                method:"POST",

                body:data

            })

        }),

        addEmployee:builder.mutation({

            query:(data)=>({

                url:"employee",

                method:"POST",

                body:data

            })

        }),

        assignManager:builder.mutation({

            query:({ id, managerId })=>({

                url:`assign/${id}`,

                method:"PUT",

                body:{ managerId }

            })

        })

    })

});

export const{

useGetEmployeesQuery,

useGetManagersQuery,

useGetComplaintsQuery,

useAddManagerMutation,

useAddEmployeeMutation,

useAssignManagerMutation

}=adminApi;