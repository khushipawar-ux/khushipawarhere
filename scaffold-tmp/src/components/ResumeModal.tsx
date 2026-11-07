"use client";

import { useEffect, useRef, useState } from "react";
import { X, Download } from "lucide-react";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const tabs = [
  {
    label: "AI/ML Engineer",
    file: "/resume/Khushi_Pawar_AIML_Resume.pdf",
    download: "Khushi_Pawar_AIML_Resume.pdf",
  },
  {
    label: "Python Developer",
    file: "/resume/Khushi_Pawar_Python_Developer_Resume.pdf",
    download: "Khushi_Pawar_Python_Developer_Resume.pdf",
  },
];

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      className="backdrop:bg-black/60 m-auto w-full max-w-2xl rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-0 shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">My Resume</h2>
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="rounded-md p-1.5 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[var(--border)] px-6 pt-4" role="tablist">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            aria-selected={activeIndex === i}
            onClick={() => setActiveIndex(i)}
            className={`px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
              activeIndex === i
                ? "border-b-2 border-[var(--accent)] text-[var(--accent)]"
                : "text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4 flex justify-end">
          <a
            href={tabs[activeIndex].file}
            download={tabs[activeIndex].download}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PDF
          </a>
        </div>
        <div className="rounded-lg border border-[var(--border)] overflow-hidden h-[55vh]">
          <iframe
            src={tabs[activeIndex].file}
            title={`${tabs[activeIndex].label} Resume`}
            className="h-full w-full"
          />
        </div>
      </div>
    </dialog>
  );
}
