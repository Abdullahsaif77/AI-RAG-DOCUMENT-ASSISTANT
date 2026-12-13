
"use client";

import { useRef, useState } from "react";
import {
  X,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

import { useUploadDocumentMutation } from "../../store/api/documentApi";

interface UploadDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function UploadDialog({
  open,
  onClose,
}: UploadDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [uploadDocument, { isLoading }] =
    useUploadDocumentMutation();

  if (!open) return null;

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    setError("");
    setSuccess("");

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Only PDF files are supported.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  }

  function handleClose() {
    if (isLoading) return;

    setFile(null);
    setError("");
    setSuccess("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    onClose();
  }

  async function handleUpload() {
    if (!file) return;

    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const result = await uploadDocument(formData).unwrap();

      setSuccess(
        `Successfully uploaded ${result.filename} (${result.total_chunks} chunks).`
      );

      setFile(null);

      if (inputRef.current) {
        inputRef.current.value = "";
      }

      onClose();
    } catch (err) {
      console.error("Document upload failed:", err);

      const message =
        err && typeof err === "object" && "data" in err
          ? (err.data as { detail?: string })?.detail
          : undefined;

      setError(message || "Upload failed. Please try again.");
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/30 p-3 backdrop-blur-[2px]">
      <div
        className="absolute inset-0"
        onClick={handleClose}
      />

      <div className="relative z-10 w-full max-w-[400px] rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:p-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold tracking-tight text-slate-800">
              Upload document
            </h2>

            <p className="mt-0.5 text-[11px] text-slate-400">
              Add a PDF to your workspace.
            </p>
          </div>

          <button
            onClick={handleClose}
            disabled={isLoading}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-40"
            aria-label="Close dialog"
          >
            <X size={16} />
          </button>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Upload area */}
        <button
          type="button"
          disabled={isLoading}
          onClick={() => inputRef.current?.click()}
          className="mt-4 flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-4 py-7 text-center transition hover:border-blue-300 hover:bg-blue-50/50 disabled:opacity-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-500 shadow-sm">
            <Upload size={17} />
          </div>

          <p className="mt-2.5 text-xs font-semibold text-slate-700">
            Choose a PDF file
          </p>

          <p className="mt-1 text-[10px] text-slate-400">
            Select a document from your computer
          </p>
        </button>

        {/* Error */}
        {error && (
          <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-red-50 px-2.5 py-2 text-[11px] text-red-600">
            <AlertCircle size={13} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-2 text-[11px] text-emerald-700">
            <CheckCircle2 size={13} className="mt-0.5 shrink-0" />
            {success}
          </div>
        )}

        {/* Selected file */}
        {file && (
          <div className="mt-3 flex items-center gap-2.5 rounded-lg border border-slate-200 px-2.5 py-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
              <FileText size={15} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-slate-700">
                {file.name}
              </p>

              <p className="mt-0.5 text-[10px] text-slate-400">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <CheckCircle2 size={15} className="shrink-0 text-emerald-500" />
          </div>
        )}

        {/* Information */}
        <div className="mt-3 rounded-lg bg-slate-50 px-3 py-2">
          <p className="text-[10px] leading-4 text-slate-500">
            <strong className="font-semibold text-slate-700">
              Supported format:
            </strong>{" "}
            PDF. Your document will be processed and indexed before you can
            start asking questions.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={handleClose}
            disabled={isLoading}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
          >
            Close
          </button>

          <button
            disabled={!file || isLoading}
            onClick={handleUpload}
            className="flex items-center gap-1.5 rounded-lg bg-blue-500 px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isLoading ? (
              <>
                <Loader2 size={12} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={12} />
                Upload PDF
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
