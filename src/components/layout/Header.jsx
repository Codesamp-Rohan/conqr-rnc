export default function Header() {
  return (
    <div className="flex items-center justify-between bg-[var(--secondary)] px-4 py-2 z-[999]">
      <div>
        <h1 className="text-[15px] font-bold">Dashboard</h1>
        <p className="text-gray-500 text-[11px]">
          Manage your AI-powered document workspace.
        </p>
      </div>

      <div className="w-7 h-7 rounded-md bg-[var(--primary)] text-white flex items-center justify-center font-semibold">
        R
      </div>
    </div>
  );
}
