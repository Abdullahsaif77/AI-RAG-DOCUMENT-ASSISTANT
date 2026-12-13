"use client";

import {
  BookOpen,
  Files,
  MessageSquare,
  Plus,
  Settings,
  PanelLeftClose,
  X,
  Loader2,
  Trash2,
  ChevronRight,
} from "lucide-react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  useGetConversationsQuery,
  useDeleteConversationMutation,
} from "../../store/api/chatApi";

interface AppSidebarProps {
  onClose: () => void;
}

export default function AppSidebar({ onClose }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const {
    data: conversations = [],
    isLoading,
    isError,
  } = useGetConversationsQuery();

  const [deleteConversation, { isLoading: isDeleting }] =
    useDeleteConversationMutation();

  async function handleDeleteConversation(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this conversation?"
    );

    if (!confirmed) return;

    try {
      await deleteConversation(id).unwrap();

      if (pathname === `/chat/${id}`) {
        router.push("/documents");
      }
    } catch (error) {
      console.error("Conversation deletion failed:", error);
      window.alert("Could not delete this conversation.");
    }
  }

  return (
    <aside className="flex h-full w-[250px] shrink-0 flex-col border-r border-slate-200/80 bg-white">
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-4">
        <Link
          href="/documents"
          onClick={onClose}
          className="group flex items-center gap-2.5"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white shadow-sm shadow-blue-500/20 transition group-hover:bg-blue-600">
            <BookOpen size={17} strokeWidth={2} />
          </div>

          <div>
            <h1 className="text-sm font-semibold tracking-tight text-slate-800">
              Papertrail
            </h1>
            <p className="text-[10px] text-slate-400">
              Document workspace
            </p>
          </div>
        </Link>

        <button
          onClick={onClose}
          className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:hidden"
          aria-label="Close sidebar"
        >
          <X size={16} />
        </button>

        <PanelLeftClose
          size={15}
          className="hidden text-slate-300 lg:block"
        />
      </div>

      {/* Sidebar content */}
      <div className="flex flex-1 flex-col overflow-y-auto p-2 scrollbar-hide">
        {/* New conversation */}
        <Link
          href="/documents"
          onClick={onClose}
          className="group flex w-full items-center justify-between rounded-lg bg-blue-500 px-3 py-2.5 text-xs font-semibold text-white shadow-sm shadow-blue-500/15 transition hover:bg-blue-600"
        >
          <span className="flex items-center gap-2">
            <Plus size={15} strokeWidth={2.5} />
            New conversation
          </span>
          <ChevronRight
            size={14}
            className="text-blue-100 transition group-hover:translate-x-0.5"
          />
        </Link>

        {/* Workspace navigation */}
        <div className="mt-6">
          <p className="mb-2 px-2 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
            Workspace
          </p>

          <nav className="space-y-0.5">
            <Link
              href="/documents"
              onClick={onClose}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs transition ${
                pathname === "/documents"
                  ? "bg-blue-50 font-semibold text-blue-600"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Files
                size={15}
                className={
                  pathname === "/documents"
                    ? "text-blue-500"
                    : "text-slate-400"
                }
              />
              Documents
            </Link>

            <Link
              href="/conversations"
              onClick={onClose}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs transition ${
                pathname === "/conversations"
                  ? "bg-blue-50 font-semibold text-blue-600"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <MessageSquare
                size={15}
                className={
                  pathname === "/conversations"
                    ? "text-blue-500"
                    : "text-slate-400"
                }
              />
              All conversations
            </Link>
          </nav>
        </div>

        {/* Recent conversations */}
        <div className="mt-6 flex-1">
          <div className="mb-2 flex items-center justify-between px-2">
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
              Recent
            </p>
            <span className="text-[9px] font-medium tabular-nums text-slate-400">
              {conversations.length}
            </span>
          </div>

          <div className="space-y-0.5">
            {isLoading && (
              <div className="flex items-center gap-2 px-2 py-2 text-[11px] text-slate-400">
                <Loader2 size={12} className="animate-spin" />
                Loading...
              </div>
            )}

            {isError && (
              <p className="rounded-md bg-red-50 px-2.5 py-2 text-[11px] text-red-600">
                Could not load.
              </p>
            )}

            {!isLoading && !isError && conversations.length === 0 && (
              <div className="rounded-lg border border-dashed border-slate-200 px-2 py-4 text-center">
                <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-50">
                  <MessageSquare size={13} className="text-slate-400" />
                </div>
                <p className="text-[11px] font-medium text-slate-600">
                  Nothing here yet
                </p>
                <p className="mt-0.5 text-[10px] leading-4 text-slate-400">
                  Start a conversation.
                </p>
              </div>
            )}

            {conversations.map((conversation) => {
              const isActive = pathname === `/chat/${conversation.id}`;

              return (
                <div
                  key={conversation.id}
                  className={`group flex min-w-0 items-center gap-1 rounded-lg py-0.5 pr-0.5 transition ${
                    isActive ? "bg-blue-50" : "hover:bg-slate-100"
                  }`}
                >
                  <Link
                    href={`/chat/${conversation.id}`}
                    onClick={onClose}
                    title={conversation.title}
                    className={`flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] ${
                      isActive
                        ? "font-semibold text-blue-600"
                        : "text-slate-600"
                    }`}
                  >
                    <MessageSquare
                      size={13}
                      className={`shrink-0 ${
                        isActive ? "text-blue-500" : "text-slate-400"
                      }`}
                    />
                    <span className="truncate">{conversation.title}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteConversation(conversation.id)
                    }
                    disabled={isDeleting}
                    aria-label={`Delete ${conversation.title}`}
                    title="Delete conversation"
                    className="rounded p-1 text-slate-400 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 focus:opacity-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Account footer */}
      <div className="shrink-0 border-t border-slate-100 p-2">
        <button
          type="button"
          className="group flex w-full items-center gap-2.5 rounded-lg p-2 text-left transition hover:bg-slate-50"
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-[10px] font-bold text-blue-600">
            AS
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-slate-700">
              Abdullah
            </p>
            <p className="text-[9px] text-slate-400">
              Settings
            </p>
          </div>

          <Settings
            size={14}
            className="text-slate-400 transition group-hover:text-blue-500"
          />
        </button>
      </div>
    </aside>
  );
}