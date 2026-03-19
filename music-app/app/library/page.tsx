import Link from "next/link";
import { Signal, Wifi, BatteryFull, ListMusic, Mic, Disc3, Download, ChevronRight } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import MiniPlayer from "@/components/MiniPlayer";

const libItems = [
  { icon: ListMusic, label: "播放列表", sub: "12 个播放列表" },
  { icon: Mic, label: "艺人", sub: "36 位艺人" },
  { icon: Disc3, label: "专辑", sub: "24 张专辑" },
  { icon: Download, label: "已下载", sub: "8 首歌曲" },
];

const recent = [
  { title: "深夜电台", bg: "#1e3a5f" },
  { title: "晨间轻音乐", bg: "#14532d" },
  { title: "运动节拍", bg: "#7c2d12" },
];

export default function LibraryPage() {
  return (
    <div className="flex flex-col h-[844px] bg-[#0a0a0a] overflow-hidden">
      <div className="flex items-center justify-between h-[62px] px-4 shrink-0">
        <span className="text-base font-semibold">9:41</span>
        <div className="flex items-center gap-2">
          <Signal size={16} /><Wifi size={16} /><BatteryFull size={16} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-[160px] flex flex-col gap-[14px]">
        <h1 className="text-[28px] font-bold">资料库</h1>

        {libItems.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="bg-white/[0.06] h-[56px] rounded-[14px] flex items-center gap-[14px] px-4 cursor-pointer">
            <Icon size={22} className="text-white shrink-0" />
            <div className="flex flex-col gap-0.5 flex-1">
              <span className="text-[15px] font-medium">{label}</span>
              <span className="text-xs text-[#a3a3a3]">{sub}</span>
            </div>
            <ChevronRight size={16} className="text-[#a3a3a3]" />
          </div>
        ))}

        <h2 className="text-base font-semibold">最近添加</h2>
        <div className="flex gap-[10px]">
          {recent.map((item) => (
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
      </div>

      <MiniPlayer />
      <BottomNav />
    </div>
  );
}
