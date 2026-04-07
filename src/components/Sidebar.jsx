import { Headphones, LayoutGrid, ChevronDown } from "lucide-react";
import { useTicketContext } from "../context/TicketContext";

export function Sidebar({ className = "" }) {
  const { views, activeView, setActiveView } = useTicketContext();
  return (
    <div
      className={`w-56 bg-[#f8f9fc] border-r border-slate-200 flex flex-col shrink-0 py-2 ${className}`}
    >
      <div className="px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-500 tracking-wider">
        <div className="flex items-center">
          <ChevronDown className="w-4 h-4 mr-2" />
          TICKET VIEWS
        </div>
      </div>

      <div className="flex flex-col gap-0.5 px-2 mb-4">
        {views.map((v, i) => (
          <button
            key={i}
            onClick={() => setActiveView(v.id)}
            className={`flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium ${
              activeView === v.id
                ? "bg-blue-600 text-white"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span>{v.name}</span>
            {v.count && (
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-bold ${activeView === v.id ? "bg-blue-500 text-white" : "text-slate-500"}`}
              >
                {v.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="px-5 py-2 flex items-center text-xs font-bold tracking-wider text-slate-500 hover:bg-slate-100 cursor-pointer mb-1 uppercase">
        <Headphones className="w-4 h-4 mr-3" />
        LIVE CHATS
      </div>
      <div className="px-5 py-2 flex items-center text-xs font-bold tracking-wider text-slate-500 hover:bg-slate-100 cursor-pointer uppercase">
        <LayoutGrid className="w-4 h-4 mr-3" />
        BOARDS
      </div>
    </div>
  );
}
