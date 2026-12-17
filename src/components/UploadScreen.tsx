import { FileSpreadsheet, Info, Trash2, Upload } from 'lucide-react';
import { ChangeEvent, DragEvent, useRef, useState } from 'react';
import { STATIC_YEARLY_SUMMARY, ScreenId } from '../data/sampleYearData';

interface UploadScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

interface PreviewDocument {
  name: string;
  sizeLabel: string;
  source: string;
}

export function UploadScreen({ onNavigate }: UploadScreenProps) {
  const [selectedDoc, setSelectedDoc] = useState<PreviewDocument | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setSelectedDoc({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      source: 'Selected in browser UI only (not read or parsed)',
    });
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    setSelectedDoc({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      source: 'Dropped in browser UI only (not read or parsed)',
    });
  };

  const handlePresetSample = (name: string, sizeLabel: string) => {
    setSelectedDoc({
      name,
      sizeLabel,
      source: 'Simulated sample filename (UI demonstration only)',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-slate-500">
          Visual Interface Mockup
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          No Document Extraction or Backend Processing
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
          Document Upload (Demonstration Only)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Demonstrates how a future file-import screen would look visually. Selecting or dropping a
          document updates only the filename preview below—no contents are extracted or analyzed.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3.5 text-sm text-amber-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p className="leading-relaxed">
          <span className="font-semibold">Important prototype notice: </span>
          This Basic Edition does not parse files, extract text, or run AI analysis. Regardless of
          what file you select here, the dashboard metrics and predefined yearly summary remain
          unchanged using static sample data.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`rounded-xl border border-dashed px-6 py-10 text-center transition-colors ${
              isDragging
                ? 'border-blue-600 bg-blue-50/60'
                : 'border-slate-300 bg-slate-50/60'
            }`}
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700">
              <Upload className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Select or drop a document to preview upload UI
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Accepted for UI preview: PDF, CSV, JSON, or TXT · Zero backend upload or parsing
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                Browse Local File (UI Preview)
              </button>
              <button
                type="button"
                onClick={() => handlePresetSample('2025-calendar-export.csv', '142.4 KB')}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Preview CSV Name
              </button>
              <button
                type="button"
                onClick={() => handlePresetSample('annual-expenses-sample.pdf', '318.0 KB')}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Preview PDF Name
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.csv,.json,.txt,.ics"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Choose a document for visual upload preview only"
            />
          </div>

          {selectedDoc && (
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-700">
                    <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {selectedDoc.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                      {selectedDoc.sizeLabel}
                      <span className="mx-1.5 text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      {selectedDoc.source}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white hover:text-slate-700"
                  aria-label="Clear selected preview file"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 border-t border-slate-200 pt-2.5 text-xs text-slate-600">
                Status: Displayed in UI preview only. File was not uploaded, parsed, or analyzed.
              </p>
            </div>
          )}
        </div>

        {/* Side panel confirming static summary remains unchanged */}
        <aside className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-slate-500">Unchanged Output Check</p>
            <h2 className="mt-1 font-display text-base font-semibold text-slate-900">
              {STATIC_YEARLY_SUMMARY.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {STATIC_YEARLY_SUMMARY.paragraphs[0]}
            </p>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-slate-800"
            >
              Return to Yearly Overview
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
