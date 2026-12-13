
"use client";

import { FileText, X, BookOpen } from "lucide-react";

interface SelectedSource {
  document_name: string;
  page_number: number;
  excerpt: string;
}

interface SourcesPanelProps {
  onClose?: () => void;
  selectedSource?: SelectedSource | null;
}

export default function SourcesPanel({
  onClose,
  selectedSource,
}: SourcesPanelProps) {
  return (
    <aside className="flex h-full w-full flex-col border-l border-[#e7e8e3] bg-white">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#e7e8e3] px-5">
        <div>
          <h2 className="text-sm font-semibold text-[#202522]">Sources</h2>
          <p className="mt-0.5 text-[11px] text-[#929791]">
            Document references
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#777d79] hover:bg-[#f7f7f4]"
            aria-label="Close sources"
          >
            <X size={17} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {selectedSource ? (
          <>
            <div className="mb-5 rounded-xl border border-[#e7e8e3] bg-[#f7f7f4] p-3">
              <div className="flex items-center gap-2">
                <FileText size={17} className="text-[#4169a8]" />
                <p className="break-all text-xs font-semibold text-[#303632]">
                  {selectedSource.document_name}
                </p>
              </div>
              <p className="mt-2 text-[11px] text-[#929791]">
                Source document
              </p>
            </div>

            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#777d79]">
              Selected reference
            </p>

            <div className="rounded-xl border border-[#b9c9df] bg-[#f8faff] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4169a8]">
                <BookOpen size={15} />
                Page {selectedSource.page_number}
              </div>

              <p className="mt-4 text-[11px] font-semibold text-[#777d79]">
                Referenced excerpt
              </p>

              <div className="mt-2 rounded-lg border border-[#e7e8e3] bg-white p-3">
                <p className="whitespace-pre-wrap text-xs leading-6 text-[#626a65]">
                  {selectedSource.excerpt}
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f7f7f4]">
              <BookOpen size={20} className="text-[#929791]" />
            </div>

            <p className="mt-4 text-sm font-medium text-[#303632]">
              No source selected
            </p>

            <p className="mt-1 max-w-[210px] text-xs leading-5 text-[#929791]">
              Click a citation beneath an AI response to inspect its source.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
