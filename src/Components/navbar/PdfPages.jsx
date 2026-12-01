import { useEffect, useRef, useState } from "react";

// Renders every page of a PDF onto canvases, so the CV shows inside the
// modal on phones too (mobile browsers can't preview a PDF inside an iframe).
const PdfPages = ({ url }) => {
  const box = useRef(null);
  const [state, setState] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    let doc;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        const worker = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
        pdfjs.GlobalWorkerOptions.workerSrc = worker;
        doc = await pdfjs.getDocument(url).promise;
        const width = box.current.clientWidth;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          if (cancelled) return;
          const base = page.getViewport({ scale: 1 });
          const scale = width / base.width;
          const vp = page.getViewport({ scale: scale * ratio });
          const canvas = document.createElement("canvas");
          canvas.width = vp.width;
          canvas.height = vp.height;
          canvas.style.width = "100%";
          canvas.style.display = "block";
          canvas.style.marginBottom = "8px";
          box.current.appendChild(canvas);
          await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
          if (n === 1) setState("ready");
        }
      } catch {
        if (!cancelled) setState("error");
      }
    })();
    return () => {
      cancelled = true;
      doc?.destroy();
    };
  }, [url]);

  return (
    <div className="relative flex-1 overflow-y-auto bg-white/90">
      {state === "loading" && (
        <p className="p-6 text-center text-sm text-black/60">Loading CV...</p>
      )}
      {state === "error" && (
        <p className="p-6 text-center text-sm text-black/70">
          Could not show the preview.{" "}
          <a href={url} target="_blank" rel="noreferrer" className="underline">
            Open the PDF
          </a>
        </p>
      )}
      <div ref={box} className="w-full" />
    </div>
  );
};

export default PdfPages;
