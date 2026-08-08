"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft, ChevronDown, X } from "lucide-react";

type DrawerView = "root" | "accounts";

export default function SidebarMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [view, setView] = useState<DrawerView>("root");
  const router = useRouter();

  if (!open) return null;

  const handleClose = () => {
    onClose();
    setTimeout(() => setView("root"), 200);
  };

  const goToDashboard = () => {
    handleClose();
    router.push("/dashboard");
  };

  const goToAccountSummary = () => {
    handleClose();
    router.push("/account-summary");
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={handleClose} />

      <div className="fixed top-0 left-0 h-full w-[320px] bg-white z-50 shadow-lg overflow-y-auto">
        <div className="flex items-center justify-between px-5 pt-5">
          <h2 className="text-lg font-bold text-uba-red">UBA INTERNET BANKING</h2>
          <button onClick={handleClose}>
            <X className="w-5 h-5 text-uba-text-secondary" />
          </button>
        </div>
        <div className="border-b border-uba-border mx-5 mt-2" />

        {view === "root" && (
          <nav className="flex flex-col pt-2">
            <button
              onClick={goToDashboard}
              className="text-left px-5 py-3 text-sm text-uba-text hover:bg-uba-surface"
            >
              Dashboard
            </button>
            <button className="text-left px-5 py-3 text-sm text-uba-text hover:bg-uba-surface">
              View Transaction Receipt
            </button>
            <button
              onClick={() => setView("accounts")}
              className="flex items-center gap-3 text-left px-5 py-3 text-sm text-uba-text hover:bg-uba-surface"
            >
              <span className="w-5 h-5 rounded-full border-2 border-uba-red flex items-center justify-center shrink-0">
                <ChevronRight className="w-3 h-3 text-uba-red" strokeWidth={3} />
              </span>
              Accounts
            </button>
            <button className="flex items-center gap-3 text-left px-5 py-3 text-sm text-uba-text hover:bg-uba-surface">
              <span className="w-5 h-5 rounded-full border-2 border-uba-red flex items-center justify-center shrink-0">
                <ChevronRight className="w-3 h-3 text-uba-red" strokeWidth={3} />
              </span>
              Transactions
            </button>

            <div className="mt-4 flex items-center gap-3 px-5 py-3">
              <span className="w-5 h-5 rounded-full border-2 border-uba-text-muted flex items-center justify-center shrink-0">
                <ChevronDown className="w-3 h-3 text-uba-text-muted" strokeWidth={3} />
              </span>
              <span className="text-sm text-uba-text-muted">MORE</span>
            </div>
            <div className="border-b border-uba-border mx-5" />
          </nav>
        )}

        {view === "accounts" && (
          <nav className="flex flex-col pt-2">
            <button
              onClick={() => setView("root")}
              className="flex items-center gap-3 text-left px-5 py-3 text-sm text-uba-red font-semibold"
            >
              <span className="w-5 h-5 rounded-full border-2 border-uba-red flex items-center justify-center shrink-0">
                <ChevronLeft className="w-3 h-3 text-uba-red" strokeWidth={3} />
              </span>
              Main Menu
            </button>

            <div className="flex items-center gap-3 px-5 py-3 bg-uba-surface">
              <span className="w-5 h-5 rounded-full border-2 border-uba-red flex items-center justify-center shrink-0">
                <ChevronLeft className="w-3 h-3 text-uba-red" strokeWidth={3} />
              </span>
              <span className="text-sm font-bold text-uba-red">Accounts</span>
            </div>

            <div className="pl-10 pr-5 py-3 bg-[#f8f8f8]">
              <span className="text-sm font-bold text-uba-text">Balance & Transaction Info</span>
            </div>

            <div className="flex flex-col pl-14 pr-5">
              <button
                onClick={goToAccountSummary}
                className="text-left py-3 text-sm text-uba-text hover:text-uba-red"
              >
                Account Summary
              </button>
              <span className="py-3 text-sm text-uba-text-secondary cursor-default">
                Account Balances Summary
              </span>
              <span className="py-3 text-sm text-uba-text-secondary cursor-default">
                Operative Accounts
              </span>
              <span className="py-3 text-sm text-uba-text-secondary cursor-default">
                Loan Accounts
              </span>
              <span className="py-3 text-sm text-uba-text-secondary cursor-default">
                Deposit Accounts
              </span>
              <span className="py-3 text-sm text-uba-text-secondary cursor-default">
                Download Statement
              </span>
            </div>
          </nav>
        )}
      </div>
    </>
  );
}