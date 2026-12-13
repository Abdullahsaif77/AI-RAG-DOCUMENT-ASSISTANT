
"use client";

import { useState } from "react";
import {
  Upload,
  FileText,
  HardDrive,
  Files,
  Loader2,
  RefreshCw,
  Menu,
} from "lucide-react";

import AppSidebar from "../../src/components/layout/AppSidebar";
import DocumentList from "../../src/components/documents/DocumentList";
import UploadDialog from "../../src/components/documents/UploadDialog";

import { useRouter } from "next/navigation";
import { useCreateConversationMutation } from "../../src/store/api/chatApi";

import type { Document } from "../../src/types/document";
import {
  useGetDocumentsQuery,
  useDeleteDocumentMutation,
} from "../../src/store/api/documentApi";

export default function DocumentsPage() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [conversationError, setConversationError] = useState("");

  const router = useRouter();

  const [
    createConversation,
    { isLoading: isCreatingConversation },
  ] = useCreateConversationMutation();

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetDocumentsQuery();

  const [deleteDocument, { isLoading: isDeleting }] =
    useDeleteDocumentMutation();

  const documents: Document[] = (data?.documents ?? []).map((doc) => ({
    id: doc.id,
    filename: doc.filename,
    file_size: "—",
    total_pages: doc.total_pages,
    status: doc.total_chunks > 0 ? "ready" : "processing",
    uploaded_at: new Date(doc.created_at).toLocaleDateString(),
  }));

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this document?"
    );

    if (!confirmed) return;

    setDeleteError("");

    try {
      await deleteDocument(id).unwrap();
    } catch (error) {
      console.error("Document deletion failed:", error);
      setDeleteError("Could not delete this document. Please try again.");
    }
  }

  async function handleOpen(id: number) {
    if (isCreatingConversation) return;

    setConversationError("");

    try {
      const conversation = await createConversation({
        document_id: id,
      }).unwrap();

      router.push(`/chat/${conversation.id}`);
    } catch (error) {
      console.error("Conversation creation failed:", error);
      setConversationError(
        "Could not start a conversation. Please try again."
      );
    }
  }

  const indexedDocuments = documents.filter(
    (document) => document.status === "ready"
  ).length;

  const totalPages = documents.reduce(
    (total, document) => total + document.total_pages,
    0
  );

  return (
    <div className="flex h-dvh overflow-hidden bg-slate-50/70">
      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/30 backdrop-blur-[1px]"
            onClick={() => setSidebarOpen(false)}
          />

          <div className="relative z-10">
            <AppSidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <AppSidebar onClose={() => {}} />
      </div>

      {/* Main content */}
      <main className="min-w-0 flex-1 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={17} />
            </button>

            <div>
              <h1 className="text-[13px] font-semibold text-slate-800">
                My Documents
              </h1>
              <p className="hidden text-[10px] text-slate-400 sm:block">
                Manage your document library
              </p>
            </div>
          </div>

          <button
            onClick={() => setUploadOpen(true)}
            className="flex items-center gap-1.5 rounded-lg bg-blue-500 px-3 py-2 text-[11px] font-medium text-white shadow-sm shadow-blue-500/10 transition hover:bg-blue-600"
          >
            <Upload size={13} />
            Upload PDF
          </button>
        </header>

        <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6 sm:py-7">
          {/* Page introduction */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-blue-500">
              YOUR WORKSPACE
            </p>

            <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
              Your documents
            </h2>

            <p className="mt-1.5 max-w-lg text-xs leading-5 text-slate-500">
              Manage your PDFs and explore their contents through
              AI-powered conversations.
            </p>
          </div>

          {/* Statistics */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-sm shadow-slate-200/20">
              <div className="flex items-center justify-between">
                <p className="text-[11px] text-slate-500">
                  Total documents
                </p>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50">
                  <Files size={14} className="text-blue-500" />
                </div>
              </div>

              <p className="mt-2 text-xl font-semibold tabular-nums text-slate-800">
                {isLoading ? "—" : documents.length}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Uploaded files
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-sm shadow-slate-200/20">
              <div className="flex items-center justify-between">
                <p className="text-[11px] text-slate-500">
                  Indexed documents
                </p>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50">
                  <FileText size={14} className="text-emerald-600" />
                </div>
              </div>

              <p className="mt-2 text-xl font-semibold tabular-nums text-slate-800">
                {isLoading ? "—" : indexedDocuments}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Ready for AI chat
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-sm shadow-slate-200/20">
              <div className="flex items-center justify-between">
                <p className="text-[11px] text-slate-500">
                  Total pages
                </p>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50">
                  <HardDrive size={14} className="text-indigo-500" />
                </div>
              </div>

              <p className="mt-2 text-xl font-semibold tabular-nums text-slate-800">
                {isLoading ? "—" : totalPages}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Across all PDFs
              </p>
            </div>
          </div>

          {/* Document collection */}
          <section className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-[13px] font-semibold text-slate-800">
                  All documents
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {isLoading
                    ? "Loading documents..."
                    : `${documents.length} documents in your library`}
                </p>
              </div>
            </div>

            {conversationError && (
              <p className="mb-3 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
                {conversationError}
              </p>
            )}

            {isCreatingConversation && (
              <div className="mb-3 flex items-center gap-2 text-[11px] text-blue-600">
                <Loader2 size={13} className="animate-spin" />
                Creating your conversation...
              </div>
            )}

            {isLoading && (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-12 text-xs text-slate-500">
                <Loader2 size={16} className="animate-spin" />
                Loading your documents...
              </div>
            )}

            {isError && (
              <div className="rounded-xl border border-red-100 bg-white p-5 text-center">
                <p className="text-xs text-red-600">
                  Could not load your documents.
                </p>

                <button
                  onClick={() => refetch()}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 transition hover:text-blue-700"
                >
                  <RefreshCw size={13} />
                  Try again
                </button>
              </div>
            )}

            {!isLoading && !isError && (
              <DocumentList
                documents={documents}
                onOpen={handleOpen}
                onDelete={handleDelete}
              />
            )}

            {deleteError && (
              <p className="mt-3 text-xs text-red-600">
                {deleteError}
              </p>
            )}

            {isDeleting && (
              <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400">
                <Loader2 size={12} className="animate-spin" />
                Deleting document...
              </div>
            )}
          </section>
        </div>
      </main>

      <UploadDialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
      />
    </div>
  );
}
