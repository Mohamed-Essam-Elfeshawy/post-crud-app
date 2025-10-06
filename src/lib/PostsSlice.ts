import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { IProduct } from "../interfaces";

export const Posts = createApi({
  reducerPath: "Posts",
  tagTypes: ["allPosts"],
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:8000" }),
  endpoints: (builder) => ({
    getAllPosts: builder.query<IProduct[], void>({
      query: () => ({
        url: "/posts",
        method: "GET",
      }),
      providesTags: ["allPosts"],
    }),
    addPost: builder.mutation<IProduct, Partial<IProduct>>({
      query: (newPost) => ({
        url: "/posts",
        method: "POST",
        body: newPost,
      }),
      invalidatesTags: ["allPosts"],
    }),
    updatePost: builder.mutation<IProduct, IProduct>({
      query: (post) => ({
        url: `/posts/${post.id}`,
        method: "PUT",
        body: post,
      }),
      invalidatesTags: ["allPosts"],
    }),
    deletePost: builder.mutation({
      query: (deleteId) => ({
        url: `/posts/${deleteId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["allPosts"],
    }),
  }),
});

export const {
  useGetAllPostsQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = Posts;
