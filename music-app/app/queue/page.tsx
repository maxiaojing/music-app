import Link from "next/link";
import { GripVertical } from "lucide-react";

const queue = [
  { title: "Stardust Avenue", artist: "Lunar Avenue", dur: "4:15" },
  { title: "Neon Arithmetic", artist: "Lunar Avenue", dur: "3:58" },
  { title: "Electric Bloom", artist: "Skyline Echo", dur: "5:01" },
  { title: "Glass Horizon", artist: "Neon Drift", dur: "3:27" },
  { title: "Night Runner", artist: "Lunar Avenue", dur: "3:15" },
];

export default function QueuePage() {
  return (
    <div className="flex flex-col h-[844px] bg-[#0a0a0a] overflow-hidden">
      {/* Status Bar */}
      <div className="flex items-center justify-between h-[62px] px-4 shrink-0">
        <span className="text-base font-semibold">9:41</span>
        <span className="text-sm text-white/60 cursor-pointer">编辑</span>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-[160px] flex flex-col gap-[14px]">
        <h1 className="text-2xl font-bold">当前播放队列</h1>
        <p className="text-sm text-[#a3a3a3] -mt-2">8 首歌曲 · 拖拽右侧把手调整顺序</p>

        <div className="flex flex-col gap-3">
          {queue.map((item, i) => (
            <Link key={i} href="/player">
              <div className="bg-white/[0.06] rounded-[16px] px-[14px] py-3 flex items-center justify-between">
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <span className="text-[15px] font-semibold truncate">{item.title}</span>
                  <span className="text-xs text-[#a3a3a3]">{item.artist} · {item.dur}</span>
                </div>
                <GripVertical size={18} className="text-[#a3a3a3] shrink-0 ml-3" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom actions */}
        <div className="flex gap-3 mt-2">
          <button className="flex-1 h-10 bg-white/[0.06] rounded-[12px] text-sm text-[#a3a3a3]">清空队列</button>
          <button className="flex-1 h-10 bg-white rounded-[12px] text-sm font-semibold text-[#0a0a0a]">保存歌单</button>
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
