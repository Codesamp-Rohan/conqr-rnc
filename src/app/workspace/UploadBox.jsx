'use client';

import { UploadCloud } from 'lucide-react';

export default function UploadBox({
  setFile,
  setSummary,
  setLoading,
}) {
  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setFile(selectedFile);

    setLoading(true);

    setSummary('');

    try {
      const { pdfjs } = await import('react-pdf');

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
      const arrayBuffer =
        await selectedFile.arrayBuffer();

      const pdf =
        await pdfjs.getDocument({
          data: arrayBuffer,
        }).promise;

      let extractedText = '';

      for (
        let pageNum = 1;
        pageNum <= pdf.numPages;
        pageNum++
      ) {
        const page =
          await pdf.getPage(pageNum);

        const textContent =
          await page.getTextContent();

        const textItems =
          textContent.items.map(
            (item) => item.str
          );

        extractedText +=
          textItems.join(' ') + '\n';
      }

      const response = await fetch(
        '/api/summarize',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            text: extractedText,
          }),
        }
      );

      const data = await response.json();

      setSummary(data.summary);
    } catch (error) {
      console.error(error);

      setSummary(
        'Failed to summarize PDF.'
      );
    }

    setLoading(false);
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      <label className="w-full max-w-2xl h-[400px] border-2 border-dashed border-gray-300 rounded-3xl bg-[#ffffff10] flex flex-col items-center justify-center cursor-pointer hover:border-[var(--primary)] transition-all z-[999]">
        
        <UploadCloud
          size={52}
          className="text-[var(--primary)] mb-6"
        />

        <h2 className="text-2xl font-medium mb-2 heading-serif">
          Upload your PDF
        </h2>

        <p className="text-blue-500 text-sm">
          Click to browse or drag & drop
        </p>

        <input
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
}