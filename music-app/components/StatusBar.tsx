export default function StatusBar() {
  return (
    <div className="flex items-center justify-between h-[62px] px-4">
      <span className="text-base font-semibold text-[#fafafa]">9:41</span>
      <div className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#fafafa]"><path d="M1 1l22 22M16.72 11.06A10.94 10.94 0 0 1 19 12.55M5 12.55a10.94 10.94 0 0 1 5.17-2.39M10.71 5.05A16 16 0 0 1 22.56 9M1.42 9a15.91 15.91 0 0 1 4.7-2.88M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#fafafa]"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#fafafa]"><rect x="2" y="7" width="18" height="11" rx="2" ry="2"/><path d="M22 11v3" strokeWidth="2" stroke="currentColor" strokeLinecap="round"/></svg>
      </div>
    </div>
  );
}
