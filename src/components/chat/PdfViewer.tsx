
"use client";

import { useEffect, useState } from "react";
import { FileText, Loader2 } from "lucide-react";

interface PdfViewerProps {
  documentId: number;
  page: number;
}

export default function PdfViewer({
  documentId,
  page,
}: PdfViewerProps) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;

    async function loadPdf() {
      try {
        setPdfUrl(null);
        setError("");

        const token = localStorage.getItem("access_token");

        if (!token) {
          throw new Error("Authentication required. Please log in again.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/upload/file/${documentId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load this PDF.");
        }

        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);

        if (!cancelled) {
          setPdfUrl(objectUrl);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load PDF."
          );
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [documentId]);

  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <FileText size={32} className="text-[#929791]" />
        <p className="text-sm text-[#626a65]">{error}</p>
      </div>
    );
  }

  if (!pdfUrl) {
    return (
      <div className="flex h-full items-center justify-center gap-2 text-sm text-[#929791]">
        <Loader2 size={18} className="animate-spin" />
        Loading PDF...
      </div>
    );
  }

  return (
    <iframe
      key={`${documentId}-${page}`}
      src={`${pdfUrl}#page=${page}`}
      title="PDF document viewer"
      className="h-full w-full border-0"
    />
  );
}
