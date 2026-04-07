import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, User, List, ChevronDown, Clock, AlertCircle, ChevronsUp } from "lucide-react";

import { useTicketContext } from "../context/TicketContext";

export function TicketList() {
  const { filteredTickets: tickets, activeTicketId, handleTicketSelect } = useTicketContext();
  return (
    <div className="w-full h-full bg-white border-r border-slate-200 flex flex-col shrink-0">

      <div className="flex items-center justify-between px-4 h-12 border-b border-slate-200">
        <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm cursor-pointer">
          <List className="w-4 h-4 text-slate-500" />
          <span>My Tickets</span>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </div>
        <SlidersHorizontal className="w-4 h-4 text-slate-500 cursor-pointer" />
      </div>


      <div className="p-3 border-b border-slate-200 bg-slate-50/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search tickets" 
            className="w-full bg-white border border-slate-200 rounded-md py-1.5 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>


      <div className="flex-1 overflow-y-auto pb-16 md:pb-0">
        {tickets.map((t, idx) => {
          const isActive = activeTicketId === t.id;
          return (
            <div 
              key={idx + t.id}
              onClick={() => handleTicketSelect(t.id)}
              className={`p-3 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors ${
                isActive ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-1">
                <div className="flex gap-3">
                  <div className="mt-0.5">
                    <Checkbox checked={isActive} />
                  </div>
                  <span className={`text-sm font-semibold flex-1 ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                    {t.title}
                  </span>
                </div>
                <span className="text-xs text-slate-400 shrink-0 ml-2">{t.date}</span>
              </div>
              
              <div className="flex items-center gap-2 pl-7 mt-1.5">
                <span className="text-[11px] font-medium text-slate-400">{t.id}</span>
                <Badge variant="outline" className={`text-[10px] px-1.5 py-0 h-4 font-bold border-transparent ${
                  t.status === 'To Do' ? 'bg-blue-100 text-blue-700' :
                  t.status === 'Done' ? 'bg-green-100 text-green-700' : ''
                }`}>
                  {t.status}
                </Badge>
                
                <div className="flex items-center gap-1 ml-auto">

                  {t.id === 'OPS-102' && <ChevronsUp className="w-4 h-4 text-orange-500" />}
                  {t.id === 'APPS-216' && t.date === 'Jun 2' && t.title !== 'Soluta quam velit' && <Clock className="w-4 h-4 text-slate-400" />}
                  {t.title === 'Soluta quam velit' && <AlertCircle className="w-4 h-4 text-red-500" />}
                  <div className="flex -space-x-1">
                    <div className="w-5 h-5 rounded-full border border-white bg-green-500" />
                    <div className="w-5 h-5 rounded-full border border-white flex items-center justify-center bg-red-100 text-red-600 text-[10px] font-bold z-10">2</div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}
