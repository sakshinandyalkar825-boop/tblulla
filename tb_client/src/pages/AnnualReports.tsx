import { Layout } from "@/components/layout/Layout";
import { EnhancedCard } from "@/components/ui/EnhancedCard";
import { ProfessionalSection, SectionHeader } from "@/components/ui/ProfessionalSection";
import { FileText, ArrowRight, X, Download, ExternalLink, Maximize2, Minimize2 } from "lucide-react";
import { useEffect, useMemo, useState, useCallback } from "react";
import { collection, onSnapshot, orderBy, query, doc, updateDoc, increment } from "firebase/firestore";
import { db } from "../lib/firebase";

// Helper function to format year as academic year (e.g., 2025 -> 2025-26, or preserves 2021-22)
const formatAcademicYear = (year: string | number) => {
  if (!year) return 'N/A';
  const str = year.toString().trim();
  if (str.includes('-')) return str;
  const currentYear = parseInt(str);
  if (isNaN(currentYear)) return str;
  const nextYear = String(currentYear + 1).slice(-2);
  return `${currentYear}-${nextYear}`;
};

export default function AnnualReports() {
  type ReportDoc = { id: string; year: string; label: string; url: string; kind?: 'pdf' | 'image'; contentType?: string; createdAt?: any };

  // Empty demo fallback
  const demoReports: ReportDoc[] = [];

  const [reports, setReports] = useState<ReportDoc[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load reports from Firestore (uploaded via admin panel)
  useEffect(() => {
    if (!db) {
      setReports([]);
      setError(null);
      setLoading(false);
      return;
    }
    try {
      const q = query(collection(db, "annualReports"), orderBy("year", "asc"));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const items = snapshot.docs.map((d) => {
            const data = d.data() as any;
            return { id: d.id, ...data, url: data.url };
          }) as ReportDoc[];
          setReports(items);
          setLoading(false);
          setError(null);
        },
        (err) => {
          console.error("AnnualReports: fetch error", err);
          setError("Failed to load annual reports");
          setLoading(false);
        }
      );
      return () => unsubscribe();
    } catch (e: any) {
      console.error(e);
      setError(e.message || "Unknown error");
      setLoading(false);
    }
  }, []);

  const reportsByYear = useMemo(() => {
    type PdfItem = { id: string; label: string; href: string; downloadCount?: number };
    type ImgItem = { label: string; href: string };
    const map = new Map<string, { pdfs: PdfItem[]; images: ImgItem[] }>();
    
    // Process reports data
    for (const r of reports) {
      const y = (r.year || "").toString();
      if (!y) continue;
      const url = r.url;
      const isPdf = (r as any).kind === 'pdf' || (url || '').toLowerCase().endsWith('.pdf');
      const isImage = (r as any).kind === 'image' || (!!url && !url.toLowerCase().endsWith('.pdf'));
      if (!map.has(y)) map.set(y, { pdfs: [], images: [] });
      const entry = { 
        id: r.id, 
        label: r.label || (isPdf ? `Annual Report ${formatAcademicYear(y)}` : "Image"), 
        href: url,
        downloadCount: (r as any).downloadCount || 0
      };
      if (isPdf) map.get(y)!.pdfs.push(entry);
      else if (isImage) map.get(y)!.images.push(entry);
    }
    
    // Convert to final format with academic years in sequence (2021-22 -> 2024-25)
    return Array.from(map.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([year, { pdfs, images }]) => ({
        year: formatAcademicYear(year),
        originalYear: year,
        pdfs,
        images
      }));
  }, [reports]);

  // Mount animation for staggered fade-up
  const [mounted, setMounted] = useState(false);
  // PDF modal state
  const [pdfId, setPdfId] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfTitle, setPdfTitle] = useState<string>("");
  const [pdfOpen, setPdfOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  // Image modal state
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageOpen, setImageOpen] = useState(false);

  const recordDownload = (id?: string | null) => {
    if (!id || !db) return;
    try {
      setReports(prev => prev.map(r => r.id === id ? { ...r, downloadCount: ((r as any).downloadCount || 0) + 1 } : r));
      updateDoc(doc(db, "annualReports", id), {
        downloadCount: increment(1)
      }).catch(e => {
        console.error("Error updating download count:", e);
      });
    } catch (e) {
      console.error("Error updating download count:", e);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  const toggleBrowserFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const handleClosePdf = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setPdfOpen(false);
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Close on ESC and lock scroll when open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClosePdf();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!pdfOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [pdfOpen]);

  return (
    <Layout>
      <ProfessionalSection variant="gradient">
        <SectionHeader
          badge="Transparency"
          title="Annual Reports"
          subtitle="Download center"
          description="Browse yearly reports and financial disclosures organized by academic year (e.g., 2025-26)."
        />

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 max-w-5xl mx-auto">
          {loading ? (
            <div className="col-span-full text-center text-sm text-muted-foreground">
              Loading reports…
            </div>
          ) : reportsByYear.length === 0 ? (
            <div className="col-span-full text-center text-sm text-muted-foreground">
              No reports available yet.
            </div>
          ) : reportsByYear.map((group, i) => (
            <div
              key={group.originalYear}
              className={`transform transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <EnhancedCard
                title={group.year}
                subtitle="Annual Reports & Documents"
                badge={`${group.pdfs.length + group.images.length} item${(group.pdfs.length + group.images.length) !== 1 ? 's' : ''}`}
                variant="featured"
                className="h-full"
              >
                <div className="space-y-4">
                  {/* Year header */}
                  <div className="flex items-center justify-between border-b border-border/50 pb-2">
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {group.year}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {group.pdfs.length} PDF{group.pdfs.length !== 1 ? 's' : ''} • {group.images.length} Image{group.images.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                  
                  {/* Images grid */}
                  {group.images.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Images</div>
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                        {group.images.map((img) => (
                          <button
                            key={img.href}
                            className="group relative rounded-md overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            onClick={() => { setImageUrl(img.href); setImageOpen(true); }}
                            aria-label={`Open ${img.label}`}
                          >
                            <img src={img.href} alt={img.label} className="w-full h-20 object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PDFs list */}
                  {group.pdfs.length > 0 && (
                    <ul className="divide-y divide-border">
                      {group.pdfs.map((file) => (
                        <li key={file.href} className="py-2">
                          <a
                            href={file.href}
                            onClick={(e) => { 
                              e.preventDefault(); 
                              setPdfId(file.id);
                              setPdfUrl(file.href); 
                              setPdfTitle(file.label); 
                              setPdfOpen(true); 
                              recordDownload(file.id);
                            }}
                            className="group flex items-center justify-between gap-3 px-1 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
                            aria-label={`Open ${file.label}`}
                          >
                            <div className="flex items-center gap-3">
                              <FileText className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-primary" />
                              <span className="relative text-sm after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r from-primary to-hope after:transition-all after:duration-300 group-hover:after:w-full">
                                {file.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] uppercase tracking-wide text-muted-foreground">PDF</span>
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-200/50">
                                {file.downloadCount || 0} {file.downloadCount === 1 ? 'download' : 'downloads'}
                              </span>
                              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </EnhancedCard>
            </div>
          ))}
        </div>
      </ProfessionalSection>
      {/* Image Preview Modal */}
      {imageOpen && imageUrl && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setImageOpen(false)} />
          <div className="relative flex h-full w-full items-center justify-center p-4">
            <div className="relative mx-auto w-[95vw] md:w-[90vw] lg:w-[85vw] h-[85vh] bg-white rounded-xl shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between border-b px-4 py-3 bg-gray-50/80 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="font-medium">Image Preview</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setImageOpen(false)} aria-label="Close" className="inline-flex items-center justify-center rounded-md p-1.5 hover:bg-gray-100">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="h-[calc(100%-44px)] bg-white flex items-center justify-center">
                <img src={imageUrl} alt="Preview" className="max-w-full max-h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      )}
      {/* PDF Full Screen Preview Modal */}
      {pdfOpen && pdfUrl && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 w-screen h-screen overflow-hidden" role="dialog" aria-modal="true">
          {/* Header bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-white shrink-0 select-none shadow-md">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400 shrink-0">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-sm text-white truncate max-w-[200px] sm:max-w-md">
                  {pdfTitle || "Annual Report - PDF Preview"}
                </h3>
                <p className="text-[11px] text-slate-400 hidden sm:block">
                  Full Screen Document Viewer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                onClick={toggleBrowserFullscreen}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white border border-slate-700 transition-colors"
                title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Mode"}
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                <span className="hidden md:inline">{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}</span>
              </button>

              <a
                href={pdfUrl}
                download
                onClick={() => recordDownload(pdfId)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white border border-slate-700 transition-colors"
                title="Download PDF"
              >
                <Download className="h-4 w-4 text-blue-400" />
                <span className="hidden sm:inline">Download</span>
              </a>

              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => recordDownload(pdfId)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white border border-slate-700 transition-colors"
                title="Open in new tab"
              >
                <ExternalLink className="h-4 w-4 text-emerald-400" />
                <span className="hidden sm:inline">Open</span>
              </a>

              <button
                onClick={handleClosePdf}
                aria-label="Close"
                className="inline-flex items-center justify-center rounded-md p-1.5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors ml-1"
                title="Close (ESC)"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Full Screen Iframe with FitH and navpanes=0 */}
          <div className="flex-1 w-full h-[calc(100vh-53px)] bg-slate-950">
            <iframe
              title={pdfTitle || "PDF preview"}
              src={`${pdfUrl}#view=FitH&navpanes=0`}
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </Layout>
  );
}
