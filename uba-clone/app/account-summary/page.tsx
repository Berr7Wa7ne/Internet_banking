import { Home, ChevronRight, Printer, ChevronDown, Star } from "lucide-react";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import GlobalOverlays from "@/components/GlobalOverlays";

const accounts = [
  {
    number: "1030975762",
    nickname: "KASTR",
    totalBalance: "2,925.00",
    availableBalance: "2,925.00",
    currency: "NGN",
  },
];

const breadcrumbs = ["ACCOUNTS", "BALANCE & TRANSACTION INFO", "ACCOUNT SUMMARY"];
const cardBase = "bg-white rounded-md border border-uba-border";

export default function AccountSummaryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#e9e9e9]">
      <TopNav />

      <div className="bg-[#f8f8f8] border-b border-uba-border py-2.5">
        <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-center relative">
          <div className="flex items-center gap-2 text-xs text-uba-text-muted">
            <Home className="w-4 h-4" />
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb} className="flex items-center gap-2">
                <ChevronRight className="w-3.5 h-3.5" />
                <span className={i === breadcrumbs.length - 1 ? "text-uba-red font-semibold" : ""}>
                  {crumb}
                </span>
              </span>
            ))}
          </div>
          <Printer className="w-5 h-5 text-uba-text-secondary cursor-pointer absolute right-4" />
        </div>
      </div>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-uba-text mb-4">Account Summary</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
          <div className={cardBase}>
            <div className="flex items-center justify-center gap-3 p-5">
              <span className="text-sm text-uba-text-secondary whitespace-nowrap">
                Search Accounts
              </span>
              <input
                type="text"
                placeholder="Enter Number or Nickname"
                className="border border-uba-border rounded-sm px-3 py-2 text-sm w-72"
              />
              <button className="bg-uba-red text-white text-xs font-bold px-6 py-2.5 rounded-sm">
                SEARCH
              </button>
            </div>

            <div className="flex items-center justify-center gap-16 border-b border-uba-border text-sm font-semibold">
              <button className="px-2 py-3 text-uba-red border-b-[3px] border-uba-red">
                OPERATIVE
              </button>
              <button className="px-2 py-3 text-uba-text-muted">DEPOSITS</button>
              <button className="px-2 py-3 text-uba-text-muted">LOANS</button>
            </div>

            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-uba-text-secondary text-xs border-b border-uba-border">
                  <th className="font-normal px-5 py-3">Account Number</th>
                  <th className="font-normal px-5 py-3">Account Nickname</th>
                  <th className="font-normal px-5 py-3">Total Balance</th>
                  <th className="font-normal px-5 py-3">
                    Available
                    <br />
                    Balance
                  </th>
                  <th className="font-normal px-5 py-3">Currency</th>
                  <th className="font-normal px-5 py-3">More Actions</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((acc) => (
                  <tr key={acc.number} className="border-b-2 border-uba-border">
                    <td className="px-5 py-3 text-uba-red font-medium">{acc.number}</td>
                    <td className="px-5 py-3">{acc.nickname}</td>
                    <td className="px-5 py-3">{acc.totalBalance}</td>
                    <td className="px-5 py-3">{acc.availableBalance}</td>
                    <td className="px-5 py-3">{acc.currency}</td>
                    <td className="px-5 py-3 text-uba-red">
                      <ChevronDown className="w-4 h-4" strokeWidth={3} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex text-sm font-semibold px-5 pt-3 border-b border-uba-border">
              <button className="px-2 pb-3 text-uba-red border-b-[3px] border-uba-red mr-8">
                Accounts
              </button>
              <button className="px-2 pb-3 text-uba-text-muted">Account Groups</button>
            </div>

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
                <div>NGN 2,925.00</div>
                <div></div>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-4">
            <div className={`${cardBase} min-h-[160px]`}>
              <div className="bg-uba-red text-white text-sm font-bold px-4 py-2.5 rounded-t-md">
                Navigate to...
              </div>
              <div className="flex flex-col text-xs text-uba-text-muted pt-2">
                <button className="text-left px-4 py-2.5 hover:bg-uba-surface">
                  Open an Operative Account
                </button>
                <button className="text-left px-4 py-2.5 hover:bg-uba-surface">
                  Add Beneficiary
                </button>
              </div>
            </div>

            <div className={`${cardBase} min-h-[220px]`}>
              <div className="bg-uba-red text-white text-sm font-bold px-4 py-2.5 rounded-t-md">
                Favorites
              </div>
              <div className="p-4 flex flex-col gap-3 text-xs">
                <span className="text-uba-text-muted">Select your favorite activity</span>
                <select className="border border-uba-border rounded-sm px-2 py-2 text-uba-text-muted">
                  <option>Type to search</option>
                </select>
                <button className="text-uba-red font-semibold self-start flex items-center gap-1.5">
                  <Star className="w-4 h-4" fill="currentColor" />
                  Add to Favorites
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
      <GlobalOverlays />
    </div>
  );
}