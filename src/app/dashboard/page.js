import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import SearchBar from '@/components/dashboard/SearchBar';
import DocumentCard from '@/components/dashboard/DocumentCard';

import { documents } from '@/data/documents';

export default function DashboardPage() {
  return (
    <main className="flex min-h-[100%] bg-[var(--background)]">
      <Sidebar />
      <section className="flex-1 overflow-y-hidden relative">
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
        <Header />
        <div className="flex-1 flex flex-col gap-8 items-center justify-center max-w-[1080px] h-full z-[999] z-[999]">
          <div className="flex flex-col items-center justify-center z-[999]">
            <h2
              className="text-center text-[24px] text-[var(--primary)]"
              style={{ fontFamily: 'var(--font-instrument-serif)' }}
            >
              Hey, User
            </h2>
            <h1 className="text-center text-2xl">
              What do you want to do today?
            </h1>
          </div>
          <SearchBar />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-2 w-full max-w-[720px]">
            {documents.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
