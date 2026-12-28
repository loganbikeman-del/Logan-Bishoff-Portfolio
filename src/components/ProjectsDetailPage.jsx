import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { projectsData } from "../data/projectsData";
import { ArrowLeft, X, FileText, ExternalLink } from "lucide-react";

export const ProjectDetailPage = () => {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);

  // Lightbox Modal State
  const [selectedImage, setSelectedImage] = useState(null);

  // Close lightbox on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!project) {
    return (
      <div className="py-24 px-4 text-center min-h-screen">
        <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
        <Link to="/" className="text-primary underline">
          &larr; Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="py-16 px-4 max-w-5xl mx-auto">
      {/* Back Link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      {/* Header: Centered Title & Centered Tags */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{project.title}</h1>
        <div className="flex flex-wrap justify-center gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3.5 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Overview & Technical Specs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-border/40 mb-16">
        <div className="md:col-span-2 space-y-3">
          <h2 className="text-xl font-semibold">Project Overview</h2>
          <p className="text-muted-foreground leading-relaxed">{project.overview}</p>
        </div>

        {project.specifications && (
          <div className="bg-card p-6 rounded-xl border border-border/50 h-fit space-y-3 shadow-xs">
            <h3 className="font-semibold text-base mb-2">Technical Specifications</h3>
            {project.specifications.map((spec) => (
              <div
                key={spec.label}
                className="border-b border-border/30 pb-2 last:border-none last:pb-0"
              >
                <span className="text-xs text-muted-foreground block">{spec.label}</span>
                <span className="font-semibold text-sm">{spec.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Alternating Breakdown Sections */}
      <div className="space-y-16">
        <h2 className="text-2xl font-bold text-center mb-8">Detailed Breakdown</h2>

        {project.images.map((item, index) => {
          const isEven = index % 2 === 0;
          const imageList = item.urls ? item.urls : [item.url];

          return (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                isEven ? "" : "md:flex-row-reverse"
              }`}
            >
              {/* Image Container */}
              <div className="w-full md:w-1/2">
                <div className="rounded-xl overflow-hidden border border-border/40 bg-muted/30 shadow-md">
                  <div
                    className={`grid gap-2 p-2 ${
                      imageList.length === 1
                        ? "grid-cols-1"
                        : imageList.length === 2
                        ? "grid-cols-2"
                        : "grid-cols-1 sm:grid-cols-3"
                    }`}
                  >
                    {imageList.map((imgUrl, imgIdx) => (
                      <div
                        key={imgIdx}
                        onClick={() =>
                          setSelectedImage({
                            url: imgUrl,
                            caption: item.caption,
                          })
                        }
                        className="group relative cursor-pointer min-h-[220px] bg-card/60 rounded-lg overflow-hidden flex items-center justify-center border border-border/20"
                      >
                        <img
                          src={imgUrl}
                          alt={`${item.caption} - view ${imgIdx + 1}`}
                          className="w-full h-full max-h-72 object-contain p-2 group-hover:scale-105 transition-transform duration-300 antialiased"
                          loading="eager"
                        />
                        {/* Click to Expand Hint Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold rounded-lg">
                          Click for Fullscreen
                        </div>
                      </div>
                    ))}
                  </div>

                  {item.caption && (
                    <div className="p-3 bg-card/80 text-xs text-center font-medium text-muted-foreground border-t border-border/20">
                      {item.caption}
                    </div>
                  )}
                </div>
              </div>

              {/* Description & Optional PDF Button */}
              <div className="w-full md:w-1/2 space-y-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {item.caption || `Section ${index + 1}`}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>

                {/* PDF Report Button */}
                {item.pdfUrl && (
                  <div className="pt-2">
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-all shadow-xs hover:shadow-md hover:scale-[1.02] active:scale-95 cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>{item.pdfLabel || "View PDF Report"}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional Performance Comparison Table */}
      {project.comparisonTable &&
        project.comparisonTable.headers &&
        project.comparisonTable.rows && (
          <div className="mt-16 pt-12 border-t border-border/40">
            <h2 className="text-2xl font-bold text-center mb-6">
              {project.comparisonTable.title}
            </h2>
            <div className="overflow-x-auto rounded-xl border border-border/50 bg-card shadow-xs">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border/50 bg-muted/40">
                    {project.comparisonTable.headers.map((header, idx) => (
                      <th
                        key={header}
                        className={`py-3.5 px-5 font-semibold text-foreground ${
                          idx > 0 ? "text-center" : ""
                        }`}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {project.comparisonTable.rows.map((row, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className="border-b border-border/30 last:border-none hover:bg-muted/20 transition-colors"
                    >
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className={`py-3.5 px-5 ${
                            cellIndex === 0
                              ? "font-medium text-foreground"
                              : cellIndex === row.length - 1
                              ? "text-center font-semibold text-primary"
                              : "text-center text-muted-foreground"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      {/* Full-Screen Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors z-10 cursor-pointer"
            aria-label="Close fullscreen view"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div
            className="max-w-5xl max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.url}
              alt={selectedImage.caption || "Full screen image"}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            {selectedImage.caption && (
              <p className="mt-4 text-white/90 text-sm font-medium text-center bg-black/50 px-4 py-2 rounded-full border border-white/10">
                {selectedImage.caption}
              </p>
            )}
            <p className="mt-2 text-xs text-white/50">
              Press ESC or click outside to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetailPage;