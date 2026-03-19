import Link from "next/link";
import { Signal, Wifi, BatteryFull } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import MiniPlayer from "@/components/MiniPlayer";

export default function HomePage() {
  return (
    <div className="flex flex-col h-[844px] bg-[#0a0a0a] overflow-hidden">
      {/* Status Bar */}
      <div className="flex items-center justify-between h-[62px] px-4 shrink-0">
        <span className="text-base font-semibold">9:41</span>
        <div className="flex items-center gap-2">
          <Signal size={16} /><Wifi size={16} /><BatteryFull size={16} />
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-[160px] flex flex-col gap-[14px]">
        <h1 className="text-[28px] font-bold">现在就听</h1>

        {/* Featured */}
        <Link href="/playlist">
          <div
            className="w-full h-[180px] rounded-[20px] flex flex-col justify-end p-4 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #7f1d1d 0%, #111827 100%)" }}
          >
            <span className="text-xs font-semibold text-white/50">每日推荐</span>
            <span className="text-xl font-bold mt-1">Midnight City Lights</span>
            <span className="text-sm text-[#a3a3a3]">Lunar Avenue · 新专辑</span>
          </div>
        </Link>

        {/* Recently Played */}
        <h2 className="text-base font-semibold">最近播放</h2>
        <div className="flex gap-[10px]">
          {[
            { title: "Night Runner", bg: "#7f1d1d" },
            { title: "Parallel Love", bg: "#1f2937" },
            { title: "Stardust", bg: "#14532d" },
          ].map((item) => (
            <Link key={item.title} href="/playlist" className="flex-1">
              <div
                className="w-full h-[130px] rounded-[14px] flex flex-col justify-end p-[10px]"
                style={{ background: item.bg }}
              >
                <span className="text-xs font-semibold">{item.title}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Picks */}
        <h2 className="text-base font-semibold">为你精选</h2>
        <div className="bg-white/[0.06] rounded-[16px] p-[14px] flex flex-col gap-[10px]">
          {[
            { title: "Neon Arithmetic", artist: "Lunar Avenue" },
            { title: "Electric Bloom", artist: "Skyline Echo" },
            { title: "Glass Horizon", artist: "Neon Drift" },
          ].map((track) => (
            <Link key={track.title} href="/player">
              <div className="flex items-center justify-between">
                <span className="text-sm">{track.title}</span>
                <span className="text-xs text-[#a3a3a3]">{track.artist}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <MiniPlayer />
      <BottomNav />
    </div>
  );
}
