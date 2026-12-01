import React, { useEffect, useRef } from 'react';
import { FileDown, ExternalLink, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { assetUrl } from '../utils/assetUrl';

export const ResumePreviewDialog: React.FC = () => {
  const { previewResume, setPreviewResume } = usePortfolio();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (previewResume && !dialog.open) {
      dialog.showModal();
    } else if (!previewResume && dialog.open) {
      dialog.close();
    }
  }, [previewResume]);

  const resolvedUrl = previewResume ? assetUrl(previewResume.fileUrl) : '';

  const isImage = Boolean(
    previewResume && /\.(jpe?g|png|webp|gif)(\?|#|$)/i.test(previewResume.fileName || resolvedUrl)
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-preview-title"
      onCancel={(e) => {
        e.preventDefault();
        setPreviewResume(null);
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) setPreviewResume(null);
      }}
      className="portfolio-dialog max-w-4xl overflow-hidden"
    >
      {previewResume && (
        <div className="flex h-[85vh] flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="min-w-0">
              <h2 id="resume-preview-title" className="truncate text-base font-bold sm:text-lg" style={{ color: 'var(--text-primary)' }}>
                {previewResume.roleTitle}
              </h2>
              <p className="truncate font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {previewResume.fileName}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={resolvedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs btn-secondary"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Tab</span>
              </a>
              <a
                href={resolvedUrl}
                download={previewResume.fileName}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs btn-primary"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </a>
              <button
                type="button"
                onClick={() => setPreviewResume(null)}
                aria-label="Close document preview"
                className="rounded-xl border p-2 transition-colors hover:bg-white/10"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-950/60 p-2 sm:p-4">
            {isImage ? (
              <img
                src={resolvedUrl}
                alt={previewResume.roleTitle}
                className="max-h-full max-w-full rounded-xl border object-contain shadow-xl"
                style={{ borderColor: 'var(--border-subtle)' }}
              />
            ) : (
              <iframe
                title={`${previewResume.roleTitle} PDF Preview`}
                src={resolvedUrl}
                className="h-full w-full rounded-xl border bg-white"
                style={{ borderColor: 'var(--border-subtle)' }}
              />
            )}
          </div>
        </div>
      )}
    </dialog>
  );
};
