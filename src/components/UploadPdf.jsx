import React, { useState, useRef, useEffect } from "react";
import DraggableField from "./DraggableField";
import * as pdfjsLib from "pdfjs-dist";
import { LuUpload } from "react-icons/lu";
import { signPdf as signPdfAPI } from "../api";


// PDF worker
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

const UploadPdf = ({
  setIsDownloadEnabled,
  fields,
  setFields,
  setCurrentPage,
  onEditSignature,
}) => {
  const fileInputRef = useRef(null);
  const canvasRef = useRef(null);

  const [pdfDoc, setPdfDoc] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [viewportScale, setViewportScale] = useState(1);
  const [pdfPageSize, setPdfPageSize] = useState(null);
  const [isSigning, setIsSigning] = useState(false);



 
  useEffect(() => setCurrentPage(pageNum), [pageNum, setCurrentPage]);

  // Load PDF
  const handleFile = (file) => {
    if (!file || file.type !== "application/pdf") return;

    setIsLoading(true);
    setPdfFile(file);
    setIsDownloadEnabled(true);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const pdf = await pdfjsLib.getDocument(
        new Uint8Array(e.target.result)
      ).promise;
      setPdfDoc(pdf);
      setPageNum(1);
      setIsLoading(false);
    };
    reader.readAsArrayBuffer(file);
  };

  const removePdf = () => {
    setPdfDoc(null);
    setPdfFile(null);
    setIsDownloadEnabled(false);
  };

  // Render PDF page
  useEffect(() => {
    const renderPage = async () => {
      if (!pdfDoc) return;

      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale });
      const pdfViewport = page.getViewport({ scale: 1 });

setPdfPageSize({
  width: pdfViewport.width,
  height: pdfViewport.height,
});

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      canvas.width = viewport.width;
      canvas.height = viewport.height;

      setCanvasSize({ width: viewport.width, height: viewport.height });
      await page.render({ canvasContext: ctx, viewport }).promise;
    };

    renderPage();
  }, [pdfDoc, pageNum, scale]);

  // Responsive scale
  useEffect(() => {
    const updateScale = () => {
      if (!canvasSize.width) return;
      const maxWidth = window.innerWidth - 32; 
      const newScale = Math.min(maxWidth / canvasSize.width, 1);
      setViewportScale(newScale);
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [canvasSize.width]);

  // Navigation
  const zoomIn = () => setScale((s) => Math.min(s + 0.2, 3));
  const zoomOut = () => setScale((s) => Math.max(s - 0.2, 0.5));

  // Remove field
  const removeField = (id) => setFields((prev) => prev.filter((f) => f.id !== id));

  // handle sign PDF
const handleSignPdf = async () => {
  if (!pdfFile || fields.length === 0) {
    alert("Please upload a PDF and add at least one field.");
    return;
  }

  // 1️ find signature field
  const signatureField = fields.find((f) => f.type === "signature");

  if (!signatureField) {
    alert("No signature field found.");
    return;
  }

  if (!signatureField.signatureBase64) {
    alert("Please draw and save your signature first.");
    return;
  }

  if (!signatureField.pdfPosition) {
    alert("Signature position is missing.");
    return;
  }

  try {
    setIsSigning(true);

    // 2 Convert PDF → Base64
    const arrayBuffer = await pdfFile.arrayBuffer();
    const pdfBase64 = btoa(
      new Uint8Array(arrayBuffer).reduce(
        (data, byte) => data + String.fromCharCode(byte),
        ""
      )
    );

    // 3️ Transform coordinates to PDF space
    const { pdfPosition, page } = signatureField;

   
    if (!pdfPageSize) {
      console.warn("PDF page size not ready, using default values");
    }

    const pageWidth = pdfPageSize?.width || 612; 
    const pageHeight = pdfPageSize?.height || 792;

    const coordinates = {
      x: pdfPosition.x,
      y: pageHeight - pdfPosition.y - pdfPosition.height, 
      width: pdfPosition.width,
      height: pdfPosition.height,
      page,
    };

   
    const payload = {
      pdfId: crypto.randomUUID(), 
      pdfBase64,
      signatureBase64: signatureField.signatureBase64.replace(
        /^data:image\/png;base64,/,
        ""
      ),
      coordinates,
    };

    console.log(" Sending payload:", payload);

    // 5️ Call API
    const result = await signPdfAPI(payload);

    console.log(" Backend response:", result);

    if (result?.success && result?.signedPdfUrl) {
      window.open(result.signedPdfUrl, "_blank");
    } else {
      alert("Signing failed.");
    }
  } catch (err) {
    console.error("Error during signing:", err);
    alert("Failed to sign PDF.");
  } finally {
    setIsSigning(false);
  }
};














  return (
    <div className="w-full flex flex-col items-center py-10 px-4">
      {!pdfFile && (
        <>
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Upload your PDF
          </h2>

          <div
            className={`w-full max-w-[500px] h-[240px] border-2 border-dashed rounded-2xl bg-white flex flex-col items-center justify-center ${
              isDragging ? "border-gray-700" : "border-gray-400"
            }`}
            onClick={() => fileInputRef.current.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFile(e.dataTransfer.files[0]);
            }}
          >
            <LuUpload className="text-4xl mb-3" />
            <p>Drag & drop your PDF here</p>
            <input
              ref={fileInputRef}
              type="file"
              hidden
              accept="application/pdf"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>
        </>
      )}

      {pdfFile && (
        <div className="mt-4 text-xs sm:text-sm text-center break-all">
          Selected: <b>{pdfFile.name}</b>
        </div>
      )}

      {pdfDoc && (
        <>
          {/* Controls */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center text-sm">
            <button onClick={() => setPageNum((p) => Math.max(p - 1, 1))}>Prev</button>
            <span>
              Page {pageNum} / {pdfDoc.numPages}
            </span>
            <button onClick={() => setPageNum((p) => Math.min(p + 1, pdfDoc.numPages))}>Next</button>
            <button onClick={zoomOut}>-</button>
            <span>{Math.round(scale * 100)}%</span>
            <button onClick={zoomIn}>+</button>
            <button onClick={removePdf}>Remove</button>
          </div>

          {/* Canvas with proper containment */}
          <div className="mt-4 w-full overflow-auto flex justify-center border shadow">
            <div
              className="relative"
              style={{
                width: canvasSize.width * viewportScale,
                height: canvasSize.height * viewportScale,
              }}
            >
              <canvas
                ref={canvasRef}
                style={{ display: "block", width: "100%", height: "100%" }}
              />

              {/* Draggable Fields */}
              <div
                className="absolute top-0 left-0"
                style={{
                  width: canvasSize.width,
                  height: canvasSize.height,
                  transform: `scale(${viewportScale})`,
                  transformOrigin: "top left",
                }}
              >
                {fields
                  .filter((f) => f.page === pageNum)
                  .map((field) => (
                    <DraggableField
                      key={field.id}
                      field={field}
                      canvasWidth={canvasSize.width}
                      canvasHeight={canvasSize.height}
                       viewportScale={viewportScale}
 onUpdate={(id, pos) => {
  console.log("onUpdate called:", id, pos, pdfPageSize);

  
  if (!pdfPageSize) {
    console.warn("pdfPageSize not ready yet, skipping update");
    return;
  }

  const pdfX = pos.leftPercent * pdfPageSize.width;
  const pdfY =
    pdfPageSize.height -
    (pos.topPercent + pos.heightPercent) * pdfPageSize.height;

  const pdfWidth = pos.widthPercent * pdfPageSize.width;
  const pdfHeight = pos.heightPercent * pdfPageSize.height;

  console.log("Calculated pdfPosition:", {
    x: pdfX,
    y: pdfY,
    width: pdfWidth,
    height: pdfHeight,
  });

  setFields((prev) =>
    prev.map((f) =>
      f.id !== id
        ? f
        : {
            ...f,
            ...pos,
            pdfPosition: {
              x: pdfX,
              y: pdfY,
              width: pdfWidth,
              height: pdfHeight,
            },
          }
    )
  );
}}



                      onRemove={removeField}
                        onEdit={onEditSignature} 
                    />
                  ))}
              </div>
            </div>
          </div>
        </>
      )}
      {/* button */}

      <div className="mt-4 flex justify-center">
  <button
  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition flex items-center justify-center"
  onClick={handleSignPdf}
  disabled={isSigning}
>
  {isSigning ? "Signing..." : "Sign PDF"}
</button>

</div>


    </div>
  );
};

export default UploadPdf; 






