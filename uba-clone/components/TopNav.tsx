"use client";

import Image from "next/image";
import { useState } from "react";
import { Search, Bell, Mail, Settings, Menu as MenuIcon } from "lucide-react";
import SidebarMenu from "./SidebarMenu";

const navItems = [
  { label: "Accounts", icon: "/icons/accounts.svg" },
  { label: "Transfers", icon: "/icons/transfers.svg" },
  { label: "Buy Airtime", icon: "/icons/buyairtime.svg" },
  { label: "Bill Payments", icon: "/icons/billpayments.svg" },
  { label: "Transfer to Card", icon: "/icons/transfertocard.svg" },
  { label: "FX Transfers", icon: "/icons/forex.svg" },
  { label: "Self Services", icon: "/icons/selfservice.svg" },
];

export default function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-[#ededed] shadow-[0_3px_6px_rgba(0,0,0,0.1)]">
        
        {/* TOP ROW */}
<div className="flex items-center px-7 pt-3">

  {/* LEFT: Profile */}
  <div className="w-20 h-20 rounded-full bg-[#8c8c8c] flex items-end justify-center overflow-hidden shrink-0">
    <svg viewBox="0 0 24 24" fill="#d9d9d9" className="w-20 h-20 mb-[-2px]">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </svg>
  </div>

  {/* 🔥 UNDERLINE WRAPPER (TEXT + ICONS) */}
  <div className="flex items-center flex-1 ml-4 border-b border-uba-border ">

    {/* COMPANY NAME */}
    <span className="text-sm font-normal tracking-wide text-uba-text whitespace-nowrap">
      KASTRO INTERNATIONAL RESOURCE , KASTRO INTERNATIONAL RESOURCES LTD
    </span>

    {/* PUSH ICONS TO FAR RIGHT */}
    <div className="flex items-center gap-6 ml-auto">
      <Search className="w-4 h-4 text-uba-text-secondary cursor-pointer" strokeWidth={2} />
      <Bell className="w-4 h-4 text-uba-text-secondary cursor-pointer" strokeWidth={2} />
      <Mail className="w-4 h-4 text-uba-text-secondary cursor-pointer" strokeWidth={2} />
      <Settings className="w-4 h-4 text-uba-text-secondary cursor-pointer" strokeWidth={2} />

      <button className="text-[11px] bg-[#d9d9d9] px-4 py-1.5 rounded-sm text-uba-text-secondary">
        LOGOUT
      </button>
    </div>
  </div>

  {/* LOGO (OUTSIDE underline) */}
  <div className="ml-4 shrink-0">
    <Image
      src="/logo.svg"
      alt="UBA - United Bank for Africa"
      width={110}
      height={44}
    />
  </div>
</div>

        {/* NAV ROW */}
        <div className="flex items-center px-24">
          <button
            onClick={() => setMenuOpen(true)}
            className="flex items-center gap-1 text-uba-red text-sm font-bold shrink-0"
          >
            <MenuIcon className="w-4 h-4" strokeWidth={3} />
            MENU
          </button>

          <div className="flex-1 flex items-center justify-center gap-0">
            {navItems.map((item, i) => (
              <div key={item.label} className="flex items-center">
                {i !== 0 && <div className="w-px h-10 bg-uba-border mx-5" />}
                <button className="flex flex-col items-center gap-1.5 text-[13px] font-bold text-uba-text-secondary hover:text-uba-red transition-colors">
                  <Image src={item.icon} alt={item.label} width={40} height={40} />
                  <span>{item.label}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </header>

      <SidebarMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}