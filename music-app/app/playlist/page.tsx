import Link from "next/link";
import { Play, Shuffle, Ellipsis } from "lucide-react";

const tracks = [
  { n: 1, title: "Midnight City Lights", artist: "Lunar Avenue", dur: "3:42" },
  { n: 2, title: "Stardust Avenue", artist: "Lunar Avenue", dur: "4:15" },
  { n: 3, title: "Neon Arithmetic", artist: "Lunar Avenue", dur: "3:58" },
  { n: 4, title: "Electric Bloom", artist: "Lunar Avenue", dur: "5:01" },
  { n: 5, title: "Glass Horizon", artist: "Lunar Avenue", dur: "3:27" },
  { n: 6, title: "Parallel Love", artist: "Lunar Avenue", dur: "4:33" },
  { n: 7, title: "Night Runner", artist: "Lunar Avenue", dur: "3:15" },
];

export default function PlaylistPage() {
  return (
    <div className="flex flex-col h-[844px] bg-[#0a0a0a] overflow-hidden">
      {/* Status Bar */}
      <div className="flex items-center justify-between h-[62px] px-4 shrink-0">
        <span className="text-base font-semibold">9:41</span>
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="7" width="18" height="11" rx="2"/></svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {/* Hero */}
        <div
          className="mx-5 h-[220px] rounded-[20px] flex flex-col justify-end p-4"
          style={{ background: "linear-gradient(135deg, #7f1d1d 0%, #111827 100%)" }}
        >
          <span className="text-[22px] font-bold text-[#F5F5F0]">Midnight City Lights</span>
          <span className="text-sm text-white/50 mt-1">Lunar Avenue · 2024 · 12 首歌曲</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 px-5 mt-4">
          <Link href="/player">
            <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <Play size={22} className="text-[#0a0a0a] ml-0.5" />
            </button>
          </Link>
          <button className="w-12 h-12 bg-white/[0.06] rounded-full flex items-center justify-center">
            <Shuffle size={18} className="text-[#fafafa]" />
          </button>
          <button className="w-12 h-12 bg-white/[0.06] rounded-full flex items-center justify-center">
            <Ellipsis size={18} className="text-[#fafafa]" />
          </button>
        </div>

        {/* Track List */}
        <div className="px-5 mt-4 flex flex-col">
          {tracks.map((t) => (
            <Link key={t.n} href="/player">
              <div className="flex items-center gap-3 h-[52px] border-b border-white/[0.06] last:border-0">
                <span className="text-sm text-[#a3a3a3] w-5 text-center shrink-0">{t.n}</span>
                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                  <span className="text-sm truncate">{t.title}</span>
                  <span className="text-xs text-[#a3a3a3] truncate">{t.artist}</span>
                </div>
                <span className="text-xs text-[#a3a3a3] shrink-0">{t.dur}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
