'use client';

import { useState } from 'react';

import { Document, Page, pdfjs } from 'react-pdf';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PDFViewer({ file }) {
  const [numPages, setNumPages] = useState(null);

  return (
    <div className="bg-white rounded-3xl p-4 h-full overflow-auto border border-gray-200">
      <div className="min-w-max">
        <Document
          file={file}
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        >
          {Array.from(new Array(numPages), (_, index) => (
            <div key={index} className="mb-6 flex justify-center">
              <Page pageNumber={index + 1} width={450} />
            </div>
          ))}
        </Document>
      </div>
    </div>
  );
}
