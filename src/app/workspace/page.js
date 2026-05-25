'use client';

import dynamic from 'next/dynamic';

// ✅ Disable SSR for PDFViewer — it uses browser-only pdfjs APIs
const PDFViewer = dynamic(() => import('@/app/workspace/PDFViewer'), { ssr: false });
const SummaryPanel = dynamic(() => import('@/app/workspace/SummaryPanel'), { ssr: false });


import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import UploadBox from '@/app/workspace/UploadBox';

export default function WorkspacePage() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <main className="flex min-h-screen bg-[var(--background)]">
      <Sidebar />

      <section className="flex-1 p-6 overflow-hidden max-h-screen">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] rounded-full bg-[var(--yellow)] blur-[120px] animate-pulse z-0" />

          <div
            className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] rounded-full bg-[var(--yellow)] blur-[120px] animate-pulse z-0"
            style={{ animationDuration: '6s' }}
          />
          <div
            className="absolute top-[40%] right-[30%] w-[300px] h-[300px] rounded-full bg-[var(--yellow)] blur-[120px] animate-pulse z-0"
            style={{ animationDuration: '8s' }}
          />
        </div>

        {!file ? (
          <UploadBox
            setFile={setFile}
            setSummary={setSummary}
            setLoading={setLoading}
          />
        ) : (
          <div className="grid grid-cols-12 gap-2 h-full z-[99]">
            <div className="col-span-5 h-[calc(100vh-48px)] z-[99]">
              <SummaryPanel summary={summary} loading={loading} />
            </div>

            <div className="col-span-7 h-[calc(100vh-48px)]">
              <PDFViewer file={file} />
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
