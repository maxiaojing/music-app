import Link from "next/link";
import { ChevronLeft, Ellipsis } from "lucide-react";

export default function ArtistPage() {
  return (
    <div className="flex flex-col h-[844px] bg-[#0a0a0a] overflow-hidden">
      {/* Status Bar */}
      <div className="flex items-center justify-between h-[62px] px-4 shrink-0 absolute top-0 left-0 right-0 z-10">
        <Link href="/"><ChevronLeft size={22} /></Link>
        <span className="text-base font-semibold">9:41</span>
        <Ellipsis size={22} />
      </div>

      <div className="flex-1 overflow-y-auto pb-[160px]">
        {/* Hero */}
        <div
          className="w-full h-[260px] flex flex-col justify-end p-5"
          style={{ background: "linear-gradient(180deg, #7f1d1d 0%, #0a0a0a 100%)" }}
        >
          <div className="mt-[62px]" />
          <h1 className="text-[28px] font-bold">Lunar Avenue</h1>
          <p className="text-sm text-[#a3a3a3] mt-1">1.2M 月听众</p>
        </div>

        <div className="px-5 flex flex-col gap-[14px] mt-4">
          {/* Hot Songs */}
          <h2 className="text-[15px] font-semibold">热门歌曲</h2>
          <div className="bg-white/[0.06] rounded-[16px] p-[14px] flex flex-col gap-3">
            {["1  Midnight City Lights", "2  Stardust Avenue", "3  Neon Arithmetic"].map((song) => (
              <Link key={song} href="/player">
                <span className="text-sm block">{song}</span>
              </Link>
            ))}
          </div>

          {/* Albums */}
          <h2 className="text-[15px] font-semibold">专辑列表</h2>
          <div className="flex gap-[10px]">
            <Link href="/playlist" className="flex-1">
              <div className="h-[110px] rounded-[14px] flex flex-col justify-end p-[10px]" style={{ background: "#7f1d1d" }}>
                <span className="text-xs">Night Runner</span>
              </div>
            </Link>
            <Link href="/playlist" className="flex-1">
              <div className="h-[110px] rounded-[14px] flex flex-col justify-end p-[10px]" style={{ background: "#1f2937" }}>
                <span className="text-xs">Parallel Love</span>
              </div>
            </Link>
          </div>

          {/* Bio */}
          <p className="text-[13px] text-[#a3a3a3]">简介：电子流行双人组，擅长合成器与城市夜景主题叙事。</p>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[350px] h-[62px] bg-white/[0.08] rounded-[31px] flex gap-1 p-1">
        {["首页", "搜索", "艺人", "设置"].map((label, i) => (
          <div key={label} className={`flex-1 flex items-center justify-center rounded-[24px] text-[10px] ${i === 2 ? "bg-white text-[#0a0a0a] font-semibold" : "text-[#a3a3a3]"}`}>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
