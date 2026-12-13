
import { baseApi } from "./baseApi";

import type {
  DocumentListResponse,
  DocumentUploadResponse,
} from "../../types/document";

export const documentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDocuments: builder.query<DocumentListResponse, void>({
      query: () => "/upload/get",
      providesTags: ["Document"],
    }),

    uploadDocument: builder.mutation<
      DocumentUploadResponse,
      FormData
    >({
      query: (body) => ({
        url: "/upload/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Document"],
    }),

    deleteDocument: builder.mutation<void, number>({
      query: (documentId) => ({
        url: `/upload/delete/${documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Document"],
    }),
  }),
});

export const {
  useGetDocumentsQuery,
  useUploadDocumentMutation,
  useDeleteDocumentMutation,
} = documentApi;
