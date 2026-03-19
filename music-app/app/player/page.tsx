"use client";
import Link from "next/link";
import { ChevronDown, Ellipsis, Shuffle, SkipBack, Pause, SkipForward, Repeat, Volume1, Volume2 } from "lucide-react";

export default function PlayerPage() {
  return (
    <div
      className="flex flex-col h-[844px] overflow-hidden"
      style={{ background: "linear-gradient(135deg, #7f1d1d 0%, #111827 100%)" }}
    >
      {/* Status Bar */}
      <div className="flex items-center justify-between h-[62px] px-4 shrink-0">
        <span className="text-base font-semibold">9:41</span>
        <div className="flex items-center gap-2 text-[#fafafa]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="7" width="18" height="11" rx="2"/></svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-[14px] px-5 pb-[90px] overflow-y-auto">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <Link href="/playlist"><ChevronDown size={22} /></Link>
          <span className="text-sm font-semibold">正在播放</span>
          <Ellipsis size={22} />
        </div>

        {/* Cover */}
        <div
          className="w-full h-[350px] rounded-[24px]"
          style={{ background: "linear-gradient(135deg, #7f1d1d 0%, #1f2937 100%)", backdropFilter: "blur(6px)" }}
        />

        {/* Song Info */}
        <div>
          <h2 className="text-2xl font-bold">Midnight City Lights</h2>
          <p className="text-sm text-[#a3a3a3] mt-1">Lunar Avenue</p>
        </div>

        {/* Lyrics */}
        <div className="bg-white/[0.06] rounded-[18px] p-[14px] flex flex-col gap-2">
          <p className="text-[13px] text-[#a3a3a3]">I hear the sirens in the rain...</p>
          <p className="text-[14px] font-semibold text-white">我们在霓虹中慢慢靠近</p>
          <p className="text-[13px] text-[#a3a3a3]">And every heartbeat syncs tonight</p>
        </div>

        {/* Progress */}
        <div className="flex flex-col gap-1">
          <div className="w-full h-1 bg-white/20 rounded-full">
            <div className="h-full w-[43%] bg-white rounded-full" />
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-[#a3a3a3]">1:42</span>
            <span className="text-xs text-[#a3a3a3]">3:58</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between px-6">
          <Shuffle size={20} className="text-[#a3a3a3]" />
          <SkipBack size={28} />
          <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <Pause size={30} className="text-[#0a0a0a]" />
          </button>
          <SkipForward size={28} />
          <Repeat size={20} className="text-[#a3a3a3]" />
        </div>

        {/* Volume */}
        <div className="flex items-center gap-[10px]">
          <Volume1 size={18} className="text-[#a3a3a3] shrink-0" />
          <div className="flex-1 h-1 bg-white/20 rounded-full">
            <div className="h-full w-[70%] bg-white rounded-full" />
          </div>
          <Volume2 size={18} className="text-[#a3a3a3] shrink-0" />
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[350px] h-[62px] bg-white/[0.08] rounded-[31px] flex gap-1 p-1">
        {["首页", "搜索", "艺人", "设置"].map((label, i) => (
          <div key={label} className={`flex-1 flex items-center justify-center rounded-[24px] text-[10px] ${i === 0 ? "bg-white text-[#0a0a0a] font-semibold" : "text-[#a3a3a3]"}`}>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
