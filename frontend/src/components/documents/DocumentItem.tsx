
import {
  FileText,
  MessageSquare,
  Trash2,
  CalendarDays,
} from "lucide-react";

import type { Document } from "../../types/document";

interface DocumentItemProps {
  document: Document;
  onOpen: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function DocumentItem({
  document,
  onOpen,
  onDelete,
}: DocumentItemProps) {
  const statusStyles = {
    ready: "bg-[#edf5ef] text-[#43866b]",
    processing: "bg-[#fff5e5] text-[#a87527]",
    failed: "bg-[#fceeed] text-[#b45d55]",
  };

  return (
    <div className="group rounded-lg border border-[#e7e8e3] bg-white p-3 transition hover:border-[#cbd5e2] hover:shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#eef2f8]">
          <FileText size={17} className="text-[#4169a8]" />
        </div>

        <button
          onClick={() => onDelete(document.id)}
          aria-label={`Delete ${document.filename}`}
          className="rounded-md p-1.5 text-[#929791] opacity-100 transition hover:bg-[#fceeed] hover:text-[#b45d55] sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <h3 className="mt-3 truncate text-[13px] font-semibold text-[#303632]">
        {document.filename}
      </h3>

      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px] text-[#929791]">
        <span>PDF</span>
        <span>·</span>
        <span>{document.file_size}</span>
        <span>·</span>
        <span>{document.total_pages} pages</span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-[9px] font-medium capitalize ${statusStyles[document.status]}`}
        >
          {document.status === "ready" ? "Indexed" : document.status}
        </span>

        <span className="flex items-center gap-1 truncate text-[9px] text-[#929791]">
          <CalendarDays size={11} />
          {document.uploaded_at}
        </span>
      </div>

      <div className="mt-3 border-t border-[#e7e8e3] pt-2.5">
        <button
          onClick={() => onOpen(document.id)}
          disabled={document.status !== "ready"}
          className="flex w-full items-center justify-center gap-1.5 rounded-md border border-[#e7e8e3] py-1.5 text-[11px] font-medium text-[#4169a8] transition hover:border-[#4169a8] hover:bg-[#eef2f8] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <MessageSquare size={13} />
          Open document chat
        </button>
      </div>
    </div>
  );
}
