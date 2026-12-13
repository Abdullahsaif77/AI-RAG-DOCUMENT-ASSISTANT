
import { baseApi } from "./baseApi";
import type {
  Conversation,
  ConversationCreate,
  ChatMessage,
  ChatRequest,
} from "../../types/chat"

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Create a conversation for a document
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

    // Get all conversations
    getConversations: builder.query<Conversation[], void>({
      query: () => "/chats/",
      providesTags: ["Conversation"],
    }),

    // Delete a conversation
    deleteConversation: builder.mutation<void, number>({
      query: (conversationId) => ({
        url: `/chats/${conversationId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Conversation"],
    }),

    // Get messages for a conversation
    getMessages: builder.query<ChatMessage[], number>({
      query: (conversationId) =>
        `/chats/${conversationId}/messages/`,
      providesTags: ["Message"],
    }),

    // Send a message
    sendMessage: builder.mutation<
      ChatMessage,
      { conversationId: number; body: ChatRequest }
    >({
      query: ({ conversationId, body }) => ({
        url: `/chats/${conversationId}/messages/`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Message"],
    }),
  }),
});

export const {
  useCreateConversationMutation,
  useGetConversationsQuery,
  useDeleteConversationMutation,
  useGetMessagesQuery,
  useSendMessageMutation,
} = chatApi;
