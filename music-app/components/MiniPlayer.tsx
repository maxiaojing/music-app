"use client";
import Link from "next/link";
import { SkipBack, Pause, SkipForward } from "lucide-react";

export default function MiniPlayer() {
  return (
    <div className="fixed bottom-[82px] left-1/2 -translate-x-1/2 w-[358px] z-40">
      <div className="bg-white/[0.08] rounded-[22px] px-3 py-[10px] flex items-center justify-between">
        <div className="flex items-center gap-[10px] flex-1 min-w-0">
          <div
            className="w-11 h-11 rounded-[10px] shrink-0"
            style={{ background: "linear-gradient(135deg, #7f1d1d 0%, #111827 100%)" }}
          />
          <div className="flex flex-col gap-0.5 min-w-0">
            <Link href="/player">
              <span className="text-sm font-semibold truncate block">Midnight City Lights</span>
            </Link>
            <span className="text-xs text-[#a3a3a3] truncate">Lunar Avenue</span>
          </div>
        </div>
        <div className="flex items-center gap-[10px] shrink-0">
          <button className="text-[#fafafa]"><SkipBack size={18} /></button>
          <button className="text-[#fafafa]"><Pause size={20} /></button>
          <button className="text-[#fafafa]"><SkipForward size={18} /></button>
        </div>
      </div>
    </div>
  );
}
