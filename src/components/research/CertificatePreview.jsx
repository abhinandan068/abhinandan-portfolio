import { useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

export default function CertificatePreview({ pdf, title }) {
  const containerRef = useRef(null)
  const [width, setWidth] = useState(720)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return undefined

    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = Math.min(entry.contentRect.width, 820)
      setWidth(Math.max(nextWidth, 280))
    })

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="w-full">
      <div className="group overflow-hidden rounded-2xl border border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/5 shadow-card transition duration-300 hover:border-primary/40 hover:shadow-glow">
        <div className="flex min-h-[320px] items-center justify-center bg-slate-100/80 dark:bg-slate-950/60 p-3 sm:p-4">
          {hasError ? (
            <p className="px-6 text-center text-sm text-text-muted">
              Certificate preview could not load. You can still view or download the PDF below.
            </p>
          ) : (
            <Document
              file={pdf}
              loading={<p className="text-sm text-text-muted">Loading certificate preview...</p>}
              error={<p className="text-sm text-text-muted">Unable to load certificate preview.</p>}
              onLoadError={() => setHasError(true)}
            >
              <div className="origin-center transition duration-500 group-hover:scale-[1.03]">
                <Page
                  pageNumber={1}
                  width={width}
                  renderAnnotationLayer={false}
                  renderTextLayer={false}
                  loading={<p className="text-sm text-text-muted">Rendering first page...</p>}
                  aria-label={`First page preview of ${title}`}
                />
              </div>
            </Document>
          )}
        </div>
      </div>
    </div>
  )
}
