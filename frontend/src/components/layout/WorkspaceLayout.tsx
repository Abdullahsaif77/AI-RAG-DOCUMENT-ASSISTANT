
"use client";

import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  FileText,
  Lightbulb,
  Search,
  BookOpen,
  Sparkles,
  X,
  MessageSquare,
  Upload,
} from "lucide-react";

import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import SourcesPanel from "./SourcesPanel";

import MessageList from "../../components/chat/MessageList";
import ChatInput from "../../components/chat/ChatInput";
import PdfViewer from "../../components/chat/PdfViewer";

import type { ChatMessage } from "../../types/chat";

import {
  useGetMessagesQuery,
  useSendMessageMutation,
} from "../../store/api/chatApi";

interface WorkspaceLayoutProps {
  conversationId?: number;
}

interface SelectedSource {
  document_name: string;
  page_number: number;
  excerpt: string;
  document_id: number;
}

const suggestedQuestions = [
  {
    icon: Search,
    title: "Find key information",
    question: "What are the most important points in this document?",
  },
  {
    icon: Lightbulb,
    title: "Explain a concept",
    question: "Explain the main concepts in this document.",
  },
  {
    icon: BookOpen,
    title: "Summarize the document",
    question: "Give me a concise summary of this document.",
  },
];

export default function WorkspaceLayout({
  conversationId,
}: WorkspaceLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);

  const [input, setInput] = useState("");
  const [optimisticMessages, setOptimisticMessages] = useState<ChatMessage[]>(
    []
  );

  const [selectedSource, setSelectedSource] =
    useState<SelectedSource | null>(null);

  const {
    data: messages = [],
    isLoading: isMessagesLoading,
    isError: isMessagesError,
    refetch,
  } = useGetMessagesQuery(conversationId ?? skipToken);

  const [sendMessage, { isLoading: isSending }] =
    useSendMessageMutation();

  const displayMessages = [...messages, ...optimisticMessages];

  const handleSend = async (content: string) => {
    if (!conversationId || !content.trim() || isSending) return;

    const messageContent = content.trim();

    const temporaryMessage: ChatMessage = {
      id: Date.now(),
      conversation_id: conversationId,
      role: "user",
      content: messageContent,
      created_at: new Date().toISOString(),
    };

    setOptimisticMessages((previous) => [
      ...previous,
      temporaryMessage,
    ]);

    setInput("");

    try {
      await sendMessage({
        conversationId,
        body: {
          content: messageContent,
        },
      }).unwrap();

      await refetch();
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setOptimisticMessages([]);
    }
  };

  const handleSourceClick = (source: SelectedSource) => {
    setSelectedSource(source);
    setSourcesOpen(true);
    setPdfOpen(true);
  };

  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-white text-slate-900">
      <AppSidebar onClose={() => setSidebarOpen(false)} />

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AppHeader
          onMenuClick={() => setSidebarOpen(true)}
          onSourcesClick={() => {
            if (conversationId) {
              setSourcesOpen((open) => !open);
            }
          }}
        />

        <div className="flex min-h-0 flex-1 overflow-hidden">
          <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
            {!conversationId ? (
              /* DEFAULT WORKSPACE */
              <div className="flex flex-1 items-center justify-center overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
                <div className="w-full max-w-3xl">

                  {/* Welcome heading */}
                  <div className="mb-6 text-center">
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
                      <Sparkles size={21} />
                    </div>

                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-500">
                      Your document workspace
                    </p>

                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                      Welcome to Papertrail
                    </h1>

                    <p className="mx-auto mt-2 max-w-lg text-xs leading-6 text-slate-500 sm:text-sm">
                      Your documents, your knowledge, one conversation.
                      Upload a PDF, ask questions, and discover what matters.
                    </p>
                  </div>

                  {/* Upload card */}
                  <div className="rounded-xl border border-slate-200 bg-white px-5 py-5 shadow-sm transition hover:border-blue-200 sm:py-6">
                    <div className="mx-auto flex max-w-md flex-col items-center text-center">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                        <Upload size={19} />
                      </div>

                      <h2 className="text-sm font-semibold text-slate-900">
                        Start with a document
                      </h2>

                      <p className="mt-1.5 text-xs leading-5 text-slate-500">
                        Bring your research papers, reports, notes, and
                        other PDFs into one focused workspace.
                      </p>

                      <a
                        href="/documents"
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-600"
                      >
                        <FileText size={14} />
                        Browse documents
                      </a>
                    </div>
                  </div>

                  {/* Feature cards */}
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-200">
                      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                        <MessageSquare size={16} />
                      </div>

                      <h3 className="text-xs font-semibold text-slate-900">
                        Chat with PDFs
                      </h3>

                      <p className="mt-1 text-[11px] leading-5 text-slate-500">
                        Ask questions and understand your documents.
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-200">
                      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                        <BookOpen size={16} />
                      </div>

                      <h3 className="text-xs font-semibold text-slate-900">
                        Explore sources
                      </h3>

                      <p className="mt-1 text-[11px] leading-5 text-slate-500">
                        Trace answers back to their original pages.
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-200">
                      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                        <Sparkles size={16} />
                      </div>

                      <h3 className="text-xs font-semibold text-slate-900">
                        Get AI insights
                      </h3>

                      <p className="mt-1 text-[11px] leading-5 text-slate-500">
                        Summarize, explain, and discover key information.
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-center text-[10px] text-slate-400">
                    Read. Ask. Discover.
                  </p>
                </div>
              </div>
            ) : isMessagesLoading ? (
              /* LOADING */
              <div className="flex flex-1 items-center justify-center">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
                  Loading conversation...
                </div>
              </div>
            ) : isMessagesError ? (
              /* ERROR */
              <div className="flex flex-1 items-center justify-center px-5">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-500">
                    <FileText size={19} />
                  </div>

                  <h2 className="text-sm font-semibold text-slate-900">
                    Could not load conversation
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Something went wrong while loading your messages.
                  </p>

                  <button
                    onClick={() => refetch()}
                    className="mt-3 rounded-lg bg-blue-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-600"
                  >
                    Try again
                  </button>
                </div>
              </div>
            ) : displayMessages.length === 0 ? (
              /* EMPTY SELECTED CONVERSATION */
              <div className="flex flex-1 items-center justify-center overflow-y-auto px-5 py-6">
                <div className="w-full max-w-2xl">
                  <div className="mb-6 text-center">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
                      <Sparkles size={20} />
                    </div>

                    <h2 className="text-xl font-semibold text-slate-900">
                      What would you like to know?
                    </h2>

                    <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
                      Ask a question about your document to get started.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {suggestedQuestions.map((item) => {
                      const Icon = item.icon;

                      return (
                        <button
                          key={item.title}
                          onClick={() => handleSend(item.question)}
                          disabled={isSending}
                          className="rounded-xl border border-slate-200 bg-white p-3.5 text-left transition hover:border-blue-200 hover:bg-blue-50/40 disabled:opacity-50"
                        >
                          <Icon size={17} className="mb-2.5 text-blue-500" />

                          <p className="text-xs font-semibold text-slate-900">
                            {item.title}
                          </p>

                          <p className="mt-1 text-[11px] leading-5 text-slate-500">
                            {item.question}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              /* CHAT MESSAGES */
              <MessageList
                messages={displayMessages}
                onSourceClick={handleSourceClick}
              />
            )}

            {/* CHAT INPUT */}
            {conversationId && (
              <div className="border-t border-slate-100 bg-white px-4 py-3 sm:px-6">
                <div className="mx-auto w-full max-w-4xl">
                  <ChatInput
                    value={input}
                    onChange={setInput}
                    onSend={handleSend}
                    isLoading={isSending}
                  />

                  <p className="mt-1.5 text-center text-[10px] text-slate-400">
                    Papertrail AI can make mistakes. Verify important
                    information with your source documents.
                  </p>
                </div>
              </div>
            )}
          </main>

          {/* DESKTOP SOURCES PANEL */}
          {conversationId && sourcesOpen && (
            <aside className="hidden w-[320px] shrink-0 border-l border-slate-200 bg-white lg:block">
              <SourcesPanel
                source={selectedSource}
                onClose={() => setSourcesOpen(false)}
              />
            </aside>
          )}
        </div>
      </div>

      {/* MOBILE SOURCES DRAWER */}
      {conversationId && sourcesOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/30"
            onClick={() => setSourcesOpen(false)}
          />

          <div className="absolute right-0 top-0 flex h-full w-full max-w-[360px] flex-col bg-white shadow-xl">
            <SourcesPanel
              source={selectedSource}
              onClose={() => setSourcesOpen(false)}
            />
          </div>
        </div>
      )}

      {/* PDF VIEWER MODAL */}
      {pdfOpen && selectedSource && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-3 sm:p-6">
          <div className="relative flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-slate-900">
                  {selectedSource.document_name}
                </h2>

                <p className="text-xs text-slate-500">
                  Page {selectedSource.page_number}
                </p>
              </div>

              <button
                onClick={() => setPdfOpen(false)}
                className="ml-3 rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close PDF viewer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="min-h-0 flex-1">
              <PdfViewer
                documentId={selectedSource.document_id}
                page={selectedSource.page_number}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
