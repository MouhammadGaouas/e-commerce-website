export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-64 rounded-xl bg-white/[0.06]" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="h-32 rounded-2xl border border-white/[0.07] bg-[#141417]" />
        <div className="h-32 rounded-2xl border border-white/[0.07] bg-[#141417]" />
        <div className="h-32 rounded-2xl border border-white/[0.07] bg-[#141417]" />
        <div className="h-32 rounded-2xl border border-white/[0.07] bg-[#141417]" />
      </div>
      <div className="h-64 rounded-2xl border border-white/[0.07] bg-[#141417]" />
    </div>
  );
}
