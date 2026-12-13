
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MessageSquare,
  ArrowRight,
  Loader2,
  Trash2,
} from "lucide-react";

import ProtectedRoute from "../../src/components/auth/ProtectedRoute";
import AppSidebar from "../../src/components/layout/AppSidebar";
import {
  useGetConversationsQuery,
  useDeleteConversationMutation,
} from "../../src/store/api/chatApi";

function ConversationsPageContent() {
  const router = useRouter();

  const {
    data: conversations = [],
    isLoading,
    isError,
  } = useGetConversationsQuery();

  const [deleteConversation, { isLoading: isDeleting }] =
    useDeleteConversationMutation();

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this conversation?"
    );

    if (!confirmed) return;

    try {
      await deleteConversation(id).unwrap();

      if (window.location.pathname === `/chat/${id}`) {
        router.push("/documents");
      }
    } catch (error) {
      console.error("Failed to delete conversation:", error);
      window.alert("Could not delete this conversation.");
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f8f9fb]">
      <AppSidebar onClose={() => {}} />

      <main className="min-w-0 flex-1 px-4 py-5 sm:px-5 lg:px-7">
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-6">
            <p className="mb-1 text-[11px] font-medium text-[#929791]">
              Workspace
            </p>

            <h1 className="text-xl font-semibold tracking-tight text-[#303632]">
              All conversations
            </h1>

            <p className="mt-1 text-xs text-[#929791]">
              Continue working with your uploaded documents.
            </p>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex items-center gap-2 py-8 text-xs text-[#929791]">
              <Loader2 size={15} className="animate-spin" />
              Loading conversations...
            </div>
          )}

          {/* Error */}
          {isError && (
            <p className="py-8 text-xs text-red-600">
              Could not load conversations. Please try again.
            </p>
          )}

          {/* Empty state */}
          {!isLoading && !isError && conversations.length === 0 && (
            <div className="rounded-lg border border-dashed border-[#d9dcd5] bg-white px-4 py-12 text-center">
              <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-[#eef2f8] text-[#4169a8]">
                <MessageSquare size={17} />
              </div>

              <h2 className="mt-3 text-sm font-semibold text-[#303632]">
                No conversations yet
              </h2>

              <p className="mt-1 text-[11px] text-[#929791]">
                Select a document to start your first conversation.
              </p>

              <Link
                href="/documents"
                className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#4169a8] px-3 py-2 text-[11px] font-medium text-white transition hover:bg-[#34588f]"
              >
                Browse documents
                <ArrowRight size={13} />
              </Link>
            </div>
          )}

          {/* Conversation list */}
          {!isLoading && !isError && conversations.length > 0 && (
            <div className="overflow-hidden rounded-lg border border-[#e7e8e3] bg-white">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className="flex items-center justify-between gap-3 border-b border-[#f0f1ed] px-3 py-3 transition last:border-b-0 hover:bg-[#fafbfc] sm:px-4"
                >
                  <Link
                    href={`/chat/${conversation.id}`}
                    className="flex min-w-0 flex-1 items-center gap-2.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#eef2f8] text-[#4169a8]">
                      <MessageSquare size={15} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="truncate text-xs font-medium text-[#303632]">
                        {conversation.title}
                      </h2>

                      <p className="mt-0.5 text-[10px] text-[#929791]">
                        {new Date(
                          conversation.created_at
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  </Link>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <Link
                      href={`/chat/${conversation.id}`}
                      aria-label="Open conversation"
                      className="rounded-md p-1.5 text-[#929791] transition hover:bg-[#eef2f8] hover:text-[#4169a8]"
                    >
                      <ArrowRight size={14} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(conversation.id)}
                      disabled={isDeleting}
                      title="Delete conversation"
                      aria-label="Delete conversation"
                      className="rounded-md p-1.5 text-[#929791] transition hover:bg-[#fceeed] hover:text-[#b45d55] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function ConversationsPage() {
  return (
    <ProtectedRoute>
      <ConversationsPageContent />
    </ProtectedRoute>
  );
}
