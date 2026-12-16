import { FileSpreadsheet, Info, Trash2, Upload, X } from 'lucide-react';
import { ChangeEvent, DragEvent, useRef, useState } from 'react';

interface UploadConceptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PreviewFile {
  name: string;
  sizeLabel: string;
  typeLabel: string;
  source: 'User File Selection (Local UI Only)' | 'Mock Filename Preview';
}

export function UploadConceptModal({ isOpen, onClose }: UploadConceptModalProps) {
  const [selectedFile, setSelectedFile] = useState<PreviewFile | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) {
    return null;
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setSelectedFile({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      typeLabel: file.type || 'Local file selection',
      source: 'User File Selection (Local UI Only)',
    });
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    setSelectedFile({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      typeLabel: file.type || 'Local file selection',
      source: 'User File Selection (Local UI Only)',
    });
  };

  const handlePresetPreview = (name: string, sizeLabel: string, typeLabel: string) => {
    setSelectedFile({
      name,
      sizeLabel,
      typeLabel,
      source: 'Mock Filename Preview',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-demo-title"
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2
              id="upload-demo-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              Data Import Concept Preview
            </h2>
            <p className="text-xs text-slate-500">
              Visual interface mockup · No file parsing or analysis occurs
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="Close upload preview"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-950">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <p className="leading-relaxed">
              <span className="font-medium">Visual demonstration only:</span> Any file chosen below
              is shown solely to preview the import layout. Nothing is uploaded, read, or analyzed,
              and all dashboard screens continue displaying the fixed 2025 fictional sample dataset.
            </p>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`rounded-xl border border-dashed px-6 py-8 text-center transition-colors ${
              isDragging
                ? 'border-blue-600 bg-blue-50/50'
                : 'border-slate-300 bg-slate-50/60'
            }`}
          >
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700">
              <Upload className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-display text-sm font-semibold text-slate-900">
              Drop a calendar or task export here to preview the UI state
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Concept formats: CSV, JSON, or ICS · Stays strictly in visual UI preview
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Choose File for Preview
              </button>
              <button
                type="button"
                onClick={() =>
                  handlePresetPreview(
                    'clara-2025-sample-calendar.csv',
                    '142.4 KB',
                    'Sample CSV Filename'
                  )
                }
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Simulate Sample Filename
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.json,.ics,.txt"
              onChange={handleFileInput}
              className="hidden"
              aria-label="Choose local file for visual preview only"
            />
          </div>

          {selectedFile ? (
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                    <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {selectedFile.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                      {selectedFile.sizeLabel}
                      <span className="mx-1.5 text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      {selectedFile.source}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFile(null)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Clear preview file"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
                Preview status: File metadata displayed visually. No contents were read or processed,
                and the dashboard remains populated with the fixed 2025 sample dataset.
              </div>
            </div>
          ) : (
            <div className="border-t border-slate-100 pt-3 text-xs text-slate-500">
              In a full production version, this step would validate column schemas before
              computing yearly metrics. In this frontend demo, it illustrates the upload interface
              only.
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50/70 px-6 py-3.5 rounded-b-2xl">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            Return to Sample Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
