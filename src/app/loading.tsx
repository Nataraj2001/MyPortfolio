export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#060913]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-blue-500" />
        <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
          Loading Portfolio...
        </p>
      </div>
    </div>
  );
}
