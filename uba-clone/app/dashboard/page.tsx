import Image from "next/image";
import { Home, X, FileText, FileSpreadsheet, Calendar, Pencil, ChevronDown } from "lucide-react";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import GlobalOverlays from "@/components/GlobalOverlays";

const fxRates = [
  { flag: "/flags/usd.gif", currency: "USD", buy: "1355.1", sell: "1355.6", mid: "1367.08" },
  { flag: "/flags/gbp.gif", currency: "GBP", buy: "1805.6708", sell: "1845.6051", mid: "1844.8061" },
  { flag: "/flags/eur.gif", currency: "EUR", buy: "1544.0009", sell: "1583.2913", mid: "1580.1394" },
  { flag: "/flags/ngn.gif", currency: "NGN", buy: "1.0", sell: "1.0", mid: "1.0" },
];

const cardBase = "bg-white rounded-md border border-uba-border";

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#e9e9e9]">
      <TopNav />

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5">
          <aside className="flex flex-col gap-4">
            <div className={`${cardBase} p-4 flex flex-col gap-4`}>
              <div>
                <h3 className="text-uba-red font-bold text-sm mb-2">My Bank Statement</h3>
                <div className="flex items-center gap-3">
                  <FileText className="w-6 h-6 text-red-600" strokeWidth={1.5} />
                  <FileSpreadsheet className="w-6 h-6 text-green-700" strokeWidth={1.5} />
                  <div className="text-xs">
                    <div className="font-semibold">Download</div>
                    <div className="text-uba-text-muted">Available in PDF and Excel</div>
                  </div>
                </div>
              </div>
              <div className="border-t border-uba-border pt-4">
                <h3 className="text-uba-red font-bold text-sm mb-2">My Transactions Diary</h3>
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-uba-red" strokeWidth={1.5} />
                  <div className="text-xs">
                    <div className="font-semibold">Sat, Aug 08, 2026</div>
                    <div className="text-uba-text-muted">No Transaction(s) Available</div>
                  </div>
                </div>
              </div>
            </div>

            <div className={cardBase}>
              <div className="bg-uba-red text-white text-sm font-bold px-4 py-2 rounded-t-md">
                Quick Links
              </div>
              <div className="flex flex-col text-xs text-uba-text-muted">
                <button className="text-left px-4 py-2.5 hover:bg-uba-surface">Bill Payments</button>
                <button className="text-left px-4 py-2.5 hover:bg-uba-surface">Transfer To Other UBA Account</button>
                <button className="text-left px-4 py-2.5 hover:bg-uba-surface">Transfer To Own Account</button>
              </div>
            </div>

            <div className={`${cardBase} overflow-hidden`}>
              <div className="bg-[#2b2b2b] text-white text-xs p-3">
                <div>Take care of</div>
                <div>your business</div>
                <div>with one code</div>
                <div className="text-uba-red font-bold mt-1">dial *919#</div>
              </div>
            </div>

            <div className={`${cardBase} p-4 flex flex-col gap-3 min-h-[220px]`}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-uba-text">Instant Widgets</h3>
                <Pencil className="w-4 h-4 text-uba-text-muted cursor-pointer" />
              </div>
              <button className="w-16 h-16 rounded-md bg-[#d9d9d9] flex items-center justify-center text-white text-2xl font-light">
                +
              </button>
            </div>
          </aside>

          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h1 className="flex items-center gap-2 text-2xl font-bold text-uba-text">
                <Home className="w-5 h-5 text-uba-red fill-uba-red" />
                Dashboard
              </h1>
              <div className="flex items-center gap-3 text-xs text-uba-red">
                <button className="hover:underline">Personalise Dashboard</button>
                <span className="text-uba-border">|</span>
                <button className="hover:underline">Reset</button>
                <span className="text-uba-border">|</span>
                <button className="hover:underline">Refresh Accounts</button>
                <span className="text-uba-border">|</span>
                <button className="hover:underline">User Guide</button>
              </div>
            </div>

            <section className={cardBase}>
              <div className="flex items-center justify-between bg-uba-red text-white text-sm font-bold px-4 py-2.5 rounded-t-md">
                FOREIGN EXCHANGE
                <X className="w-4 h-4 cursor-pointer" />
              </div>
              <div className="p-5">
                <h4 className="font-bold text-lg mb-4">Foreign Exchange Rates</h4>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-uba-text-secondary text-xs">
                      <th className="font-normal pb-2 w-16"></th>
                      <th className="font-normal pb-2">Currency</th>
                      <th className="font-normal pb-2">Buy</th>
                      <th className="font-normal pb-2">Sell</th>
                      <th className="font-normal pb-2">Mid</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fxRates.map((rate) => (
                      <tr key={rate.currency} className="border-t border-uba-border">
                        <td className="py-3">
                          <Image src={rate.flag} alt={rate.currency} width={32} height={22} />
                        </td>
                        <td className="py-3">{rate.currency}</td>
                        <td className="py-3">{rate.buy}</td>
                        <td className="py-3">{rate.sell}</td>
                        <td className="py-3">{rate.mid}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className={cardBase}>
              <div className="flex items-center justify-between bg-uba-red text-white text-sm font-bold px-4 py-2.5 rounded-t-md">
                ACCOUNT SUMMARY
                <X className="w-4 h-4 cursor-pointer" />
              </div>

              <div className="flex border-b border-uba-border text-sm font-semibold">
                <button className="flex-1 text-center py-3 text-uba-red border-b-[3px] border-uba-red">
                  OPERATIVE
                </button>
                <button className="flex-1 text-center py-3 text-uba-text-muted">DEPOSITS</button>
                <button className="flex-1 text-center py-3 text-uba-text-muted">LOANS</button>
              </div>

              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-uba-text-secondary text-xs border-b border-uba-border">
                    <th className="font-normal px-5 py-3">Account Nickname</th>
                    <th className="font-normal px-5 py-3">Account Number</th>
                    <th className="font-normal px-5 py-3">Account Type</th>
                    <th className="font-normal px-5 py-3">Available Balance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2 border-uba-border">
                    <td className="px-5 py-3 text-uba-red font-medium">KASTR</td>
                    <td className="px-5 py-3">1030975762</td>
                    <td className="px-5 py-3">Overdraft</td>
                    <td className="px-5 py-3 flex items-center justify-between">
                      NGN 2,835.62
                      <ChevronDown className="w-4 h-4 text-uba-red" strokeWidth={3} />
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="px-5 py-4">
                <div className="grid grid-cols-[1fr_1fr_1fr_1fr] text-sm pb-2">
                  <div></div>
                  <div className="text-uba-text-muted text-xs">Accounts</div>
                  <div className="text-uba-text-muted text-xs">Assets</div>
                  <div className="text-uba-text-muted text-xs">Liabilities</div>
                </div>
                <div className="border-t border-uba-border" />
                <div className="grid grid-cols-[1fr_1fr_1fr_1fr] text-sm py-2.5">
                  <div>Operative</div>
                  <div>1</div>
                  <div>NGN 2,835.62</div>
                  <div></div>
                </div>
                <div className="border-t border-uba-border" />
                <div className="grid grid-cols-[1fr_1fr_1fr_1fr] text-sm py-2.5 text-uba-text-muted">
                  <div>Deposits</div>
                  <div>0</div>
                  <div></div>
                  <div></div>
                </div>
                <div className="border-t border-uba-border" />
                <div className="grid grid-cols-[1fr_1fr_1fr_1fr] text-sm py-2.5 text-uba-text-muted">
                  <div>Loans</div>
                  <div>0</div>
                  <div></div>
                  <div></div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <GlobalOverlays />
    </div>
  );
}