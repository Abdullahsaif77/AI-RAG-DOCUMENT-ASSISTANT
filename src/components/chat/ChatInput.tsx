
"use client";

import { ArrowUp, Paperclip } from "lucide-react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
}: ChatInputProps) {
  function handleSend() {
    const trimmed = value.trim();

    if (!trimmed || disabled) return;

    onSend(trimmed);
  }

  return (
    <div className="border-t border-slate-200/70 bg-white px-3 py-2 sm:px-5">
      <div className="mx-auto max-w-[760px]">
        <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 shadow-sm transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-50">
          <textarea
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask anything about your document..."
            rows={1}
            disabled={disabled}
            className="max-h-24 min-h-8 w-full resize-none bg-transparent px-1 py-1 text-xs leading-5 text-slate-700 outline-none placeholder:text-slate-400 disabled:opacity-60"
          />

          <div className="flex items-center justify-between pt-0.5">
            <div className="flex min-w-0 items-center gap-1 text-[9px] text-slate-400">
              <Paperclip size={12} />
              <span className="truncate">Research Paper.pdf</span>
            </div>

            <button
              type="button"
              onClick={handleSend}
              disabled={!value.trim() || disabled}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500 text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <ArrowUp size={14} strokeWidth={2.3} />
            </button>
          </div>
        </div>

        <p className="mt-1.5 text-center text-[9px] text-slate-400">
          AI responses may contain inaccuracies. Verify important information
          against your source.
        </p>
      </div>
    </div>
  );
}
