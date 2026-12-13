
import { baseApi } from "./baseApi";
import type {
  Conversation,
  ConversationCreate,
} from "../../types/chat";

export const conversationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createConversation: builder.mutation<
      Conversation,
      ConversationCreate
    >({
      query: (body) => ({
        url: "/chats/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Conversation"],
    }),

    getConversations: builder.query<Conversation[], void>({
      query: () => "/chats/",
      providesTags: ["Conversation"],
    }),

    deleteConversation: builder.mutation<void, number>({
      query: (conversationId) => ({
        url: `/chats/${conversationId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Conversation"],
    }),
  }),
});

export const {
  useCreateConversationMutation,
  useGetConversationsQuery,
  useDeleteConversationMutation,
} = conversationApi;
