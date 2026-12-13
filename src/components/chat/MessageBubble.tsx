
"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FileText, User } from "lucide-react";
import type { ChatMessage, Source } from "../../types/chat";

interface MessageBubbleProps {
  message: ChatMessage;
  onSourceClick?: (source: {
    document_name: string;
    page_number: number;
    excerpt: string;
    document_id: number;
  }) => void;
}

export default function MessageBubble({
  message,
  onSourceClick,
}: MessageBubbleProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div className={`flex gap-2 ${isAssistant ? "justify-start" : "justify-end"}`}>
      {isAssistant && (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
          <FileText size={14} />
        </div>
      )}

      <div className={`min-w-0 ${isAssistant ? "max-w-[720px]" : "max-w-[600px]"}`}>
        <div
          className={`rounded-xl px-3 py-2.5 text-[13px] leading-6 ${
            isAssistant
              ? "rounded-tl-sm border border-slate-200/80 bg-white text-slate-700"
              : "rounded-tr-sm bg-blue-500 text-white"
          }`}
        >
          {isAssistant ? (
            <div className="markdown-content text-[13px] leading-6">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="mb-2 mt-3 text-base font-semibold text-slate-800">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="mb-2 mt-3 text-[15px] font-semibold text-slate-800">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="mb-1.5 mt-3 text-sm font-semibold text-slate-800">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p className="mb-2 last:mb-0">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="mb-2 list-disc space-y-0.5 pl-5">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="mb-2 list-decimal space-y-0.5 pl-5">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => <li>{children}</li>,
                  strong: ({ children }) => (
                    <strong className="font-semibold text-slate-800">
                      {children}
                    </strong>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="my-2 border-l-2 border-blue-300 pl-3 text-slate-500">
                      {children}
                    </blockquote>
                  ),
                  code: ({ children, className }) => (
                    <code
                      className={`${className ?? ""} rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-blue-700`}
                    >
                      {children}
                    </code>
                  ),
                  pre: ({ children }) => (
                    <pre className="my-2 overflow-x-auto rounded-lg bg-slate-100 p-2.5 text-[11px] leading-5 text-slate-700">
                      {children}
                    </pre>
                  ),
                  table: ({ children }) => (
                    <div className="my-2 overflow-x-auto">
                      <table className="w-full border-collapse text-left text-[11px]">
                        {children}
                      </table>
                    </div>
                  ),
                  th: ({ children }) => (
                    <th className="border border-slate-200 bg-slate-50 px-2 py-1.5 font-semibold text-slate-700">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="border border-slate-200 px-2 py-1.5">
                      {children}
                    </td>
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          ) : (
            <p className="whitespace-pre-wrap">{message.content}</p>
          )}
        </div>

        {message.sources && message.sources.length > 0 && (
          <div className="mt-2">
            <p className="mb-1.5 text-[10px] font-medium text-slate-400">
              Sources used
            </p>

            <div className="flex flex-wrap gap-1.5">
              {message.sources.map((source: Source) => (
                <button
                  key={source.source_id}
                  type="button"
                  onClick={() =>
                    onSourceClick?.({
                      document_name: source.filename || "Uploaded document",
                      page_number: source.page ?? 1,
                      excerpt: source.content,
                      document_id: source.document_id,
                    })
                  }
                  className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-[10px] text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                >
                  <FileText size={11} className="text-blue-500" />
                  <span>Source {source.source_id}</span>
                  <span className="text-slate-400">
                    p. {source.page ?? "—"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <p
          className={`mt-1 text-[10px] text-slate-400 ${
            isAssistant ? "" : "text-right"
          }`}
        >
          {new Date(message.created_at).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      {!isAssistant && (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
          <User size={14} />
        </div>
      )}
    </div>
  );
}
