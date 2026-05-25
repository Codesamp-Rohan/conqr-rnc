export default function SummaryPanel({ summary, loading }) {
  return (
    <div className="rounded-3xl p-6 border border-gray-200 h-full overflow-y-auto z-[99]">
      <div className="mb-6">
        <h2 className="text-2xl font-medium heading-serif">AI Summary</h2>

        <p className="text-sm text-gray-500 mt-1">
          Generated insights from your document
        </p>
      </div>
      {loading ? (
        <div className="space-y-4">
          <div className="h-4 rounded-full bg-gray-200 animate-pulse" />

          <div className="h-4 rounded-full bg-gray-200 w-[90%] animate-pulse" />

          <div className="h-4 rounded-full bg-gray-200 w-[80%] animate-pulse" />
        </div>
      ) : (
        <div
          className="space-y-4 text-sm leading-7 text-gray-700 whitespace-pre-wrap"
          style={{ lineHeight: '1.2' }}
        >
          {summary}
        </div>
      )}
    </div>
  );
}
