import { Search, Command } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="relative w-full max-w-[720px]">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        size={14}
      />

      <input
        type="text"
        placeholder="Search documents..."
        className="w-full bg-white border border-gray-200 heading-serif rounded-full py-2 pl-12 pr-2 outline-none focus:ring-2 focus:ring-blue-500"
      />
      <span className="flex items-center gap-1 absolute right-2 top-1/2 -translate-y-1/2 bg-[var(--deep-blue)] text-[var(--primary)] text-[11px] py-1 px-2 rounded-full">
        <Command size={10} />
        <p>K</p>
      </span>
    </div>
  );
}
