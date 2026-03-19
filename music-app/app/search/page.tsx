import { Signal, Wifi, BatteryFull } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import MiniPlayer from "@/components/MiniPlayer";

const categories = [
  { title: "热门歌单", bg: "#7f1d1d" },
  { title: "排行榜", bg: "#1e3a5f" },
  { title: "流行音乐", bg: "#14532d" },
  { title: "独立音乐", bg: "#3b1f5e" },
  { title: "嘻哈", bg: "#7c2d12" },
  { title: "电子", bg: "#164e63" },
];

export default function SearchPage() {
  return (
    <div className="flex flex-col h-[844px] bg-[#0a0a0a] overflow-hidden">
      {/* Status Bar */}
      <div className="flex items-center justify-between h-[62px] px-4 shrink-0">
        <span className="text-base font-semibold">9:41</span>
        <div className="flex items-center gap-2">
          <Signal size={16} /><Wifi size={16} /><BatteryFull size={16} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-[160px] flex flex-col gap-[14px]">
        <h1 className="text-[28px] font-bold">搜索</h1>

        {/* Search Bar */}
        <div className="bg-white/[0.06] h-[42px] rounded-[16px] flex items-center gap-2 px-[14px]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a3a3a3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <span className="text-sm text-[#a3a3a3]">搜索歌曲、艺人或专辑</span>
        </div>

        <h2 className="text-base font-semibold">浏览分类</h2>

        <div className="grid grid-cols-2 gap-[10px]">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="h-[100px] rounded-[14px] flex flex-col justify-end p-3 cursor-pointer"
              style={{ background: cat.bg }}
            >
              <span className="text-sm font-semibold text-[#F5F5F0]">{cat.title}</span>
            </div>
          ))}
        </div>
      </div>

      <MiniPlayer />
      <BottomNav />
    </div>
  );
}
