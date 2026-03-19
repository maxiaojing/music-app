"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Search, Library, User } from "lucide-react";

const tabs = [
  { href: "/", icon: House, label: "首页" },
  { href: "/search", icon: Search, label: "搜索" },
  { href: "/library", icon: Library, label: "资料库" },
  { href: "/settings", icon: User, label: "我的" },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[350px] h-[62px] bg-white/[0.08] rounded-[31px] flex gap-1 p-1 z-50">
      {tabs.map(({ href, icon: Icon, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex-1 flex flex-col items-center justify-center gap-1 rounded-[24px] transition-colors ${
              active ? "bg-white text-[#0a0a0a]" : "text-[#a3a3a3]"
            }`}
          >
            <Icon size={18} />
            <span className={`text-[10px] ${active ? "font-semibold" : "font-normal"}`}>{label}</span>
          </Link>
        );
      })}
    </div>
  );
}
