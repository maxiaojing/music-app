"use client";
import { useState } from "react";

export default function SettingsPage() {
  const [crossfade, setCrossfade] = useState(true);
  const [notifications, setNotifications] = useState(false);

  return (
    <div className="flex flex-col h-[844px] bg-[#0a0a0a] overflow-hidden">
      {/* Status Bar */}
      <div className="flex items-center justify-between h-[62px] px-4 shrink-0">
        <span className="text-base font-semibold">9:41</span>
        <span className="text-sm text-white cursor-pointer">完成</span>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-[160px] flex flex-col gap-[14px]">
        <h1 className="text-2xl font-bold">设置</h1>

        {/* Audio Card */}
        <div className="bg-white/[0.06] rounded-[16px] p-[14px] flex flex-col gap-[10px]">
          <h2 className="text-base font-semibold">音频</h2>
          <div className="flex items-center justify-between">
            <span className="text-sm">音质</span>
            <span className="text-[13px] text-white">无损 / Hi-Res</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">均衡器</span>
            <span className="text-[13px] text-[#a3a3a3]">Bass Boost</span>
          </div>
        </div>

        {/* Switches Card */}
        <div className="bg-white/[0.06] rounded-[16px] p-[14px] flex flex-col gap-[10px]">
          <div className="flex items-center justify-between">
            <span className="text-sm">包摆首节</span>
            <button
              onClick={() => setCrossfade(!crossfade)}
              className={`w-[46px] h-7 rounded-[14px] flex items-center px-[3px] transition-colors ${crossfade ? "bg-white justify-end" : "bg-white/20 justify-start"}`}
            >
              <div className="w-[22px] h-[22px] bg-[#0a0a0a] rounded-full" />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">通知开关</span>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-[46px] h-7 rounded-[14px] flex items-center px-[3px] transition-colors ${notifications ? "bg-white justify-end" : "bg-white/20 justify-start"}`}
            >
              <div className="w-[22px] h-[22px] bg-[#0a0a0a] rounded-full" />
            </button>
          </div>
        </div>

        <p className="text-xs text-[#a3a3a3]">提示：启用高音质会增加流量与耗电。</p>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[350px] h-[62px] bg-white/[0.08] rounded-[31px] flex gap-1 p-1">
        {["首页", "搜索", "艺人", "设置"].map((label, i) => (
          <div key={label} className={`flex-1 flex items-center justify-center rounded-[24px] text-[10px] ${i === 3 ? "bg-white text-[#0a0a0a] font-semibold" : "text-[#a3a3a3]"}`}>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
