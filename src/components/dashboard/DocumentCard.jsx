'use client';

import { FileText, ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DocumentCard({ document }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/workspace`)}
      className="bg-[var(--blue)] rounded-3xl p-6 border border-gray-200 hover:shadow-xl transition-all cursor-pointer group z-[999]"
      style={{ width: '100%' }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="w-12 h-12 rounded-2xl bg-[var(--deep-blue)] flex items-center justify-center">
          <FileText className="text-white" />
        </div>

        <ArrowUpRight className="text-gray-400 group-hover:text-black transition-all" />
      </div>

      <h2 className="text-[18px] font-medium mb-1 text-[var(--primary)] heading-serif">
        {document.title}
      </h2>

      <p className="text-[13px] text-gray-500">{document.description}</p>
    </div>
  );
}
