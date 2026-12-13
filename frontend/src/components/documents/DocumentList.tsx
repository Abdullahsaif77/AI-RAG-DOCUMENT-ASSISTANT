
"use client";

import { useMemo, useState } from "react";
import { Search, LayoutGrid, List } from "lucide-react";

import type { Document } from "../../types/document";
import DocumentItem from "./DocumentItem";

interface DocumentListProps {
  documents: Document[];
  onOpen: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function DocumentList({
  documents,
  onOpen,
  onDelete,
}: DocumentListProps) {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) =>
      document.filename.toLowerCase().includes(search.toLowerCase())
    );
  }, [documents, search]);

  return (
    <div>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[280px]">
          <Search
            size={14}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#929791]"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="h-8 w-full rounded-md border border-[#e7e8e3] bg-white pl-8 pr-2.5 text-[11px] text-[#303632] outline-none transition placeholder:text-[#a0a49f] focus:border-[#9aafce]"
          />
        </div>

        <div className="flex w-fit items-center gap-0.5 rounded-md border border-[#e7e8e3] bg-white p-0.5">
          <button
            onClick={() => setView("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={`rounded p-1.5 transition ${
              view === "grid"
                ? "bg-[#eef2f8] text-[#4169a8]"
                : "text-[#929791] hover:bg-[#f7f8fa]"
            }`}
          >
            <LayoutGrid size={14} />
          </button>

          <button
            onClick={() => setView("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
            className={`rounded p-1.5 transition ${
              view === "list"
                ? "bg-[#eef2f8] text-[#4169a8]"
                : "text-[#929791] hover:bg-[#f7f8fa]"
            }`}
          >
            <List size={14} />
          </button>
        </div>
      </div>

      {filteredDocuments.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-[#d9dcd5] bg-white px-4 py-10 text-center">
          <Search size={21} className="mx-auto text-[#a0a49f]" />

          <h3 className="mt-2.5 text-xs font-semibold text-[#303632]">
            No documents found
          </h3>

          <p className="mt-1 text-[11px] text-[#929791]">
            Try another search term.
          </p>
        </div>
      ) : (
        <div
          className={`mt-4 ${
            view === "grid"
              ? "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
              : "flex flex-col gap-2"
          }`}
        >
          {filteredDocuments.map((document) => (
            <DocumentItem
              key={document.id}
              document={document}
              onOpen={onOpen}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
