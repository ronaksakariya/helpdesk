import { Search, HelpCircle, Gift, ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TopBar({ onMenuClick }) {
  return (
    <header className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 text-white shrink-0 relative z-50">
      <div className="flex items-center gap-3">
        <Menu 
          className="w-5 h-5 text-slate-300 cursor-pointer xl:hidden shrink-0 hidden sm:block md:hidden" 
          onClick={onMenuClick} 
        />
        <div className="w-8 h-8 bg-blue-600 rounded items-center justify-center font-bold text-lg hidden sm:flex">
          C
        </div>
        <div className="flex items-center gap-2 xl:hidden sm:hidden" onClick={onMenuClick}>
           <Menu className="w-5 h-5 text-slate-300 cursor-pointer shrink-0" />
           <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg">
             C
           </div>
        </div>
        <span className="font-semibold text-lg hidden sm:inline">Helpdesk</span>
      </div>

      <div className="flex-1 max-w-xl px-8 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search Capacity..." 
            className="w-full bg-slate-800 border-0 rounded-md py-1.5 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-400 focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button className="hidden md:flex bg-blue-600 hover:bg-blue-700 text-white h-8 rounded-md px-4 gap-1 border-0">
          Create <ChevronDown className="w-4 h-4" />
        </Button>
        <HelpCircle className="hidden md:block w-5 h-5 text-slate-300 cursor-pointer" />
        <Gift className="hidden md:block w-5 h-5 text-slate-300 cursor-pointer" />
        
        <Search className="md:hidden w-5 h-5 text-slate-300 cursor-pointer" />

        <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-sm font-medium overflow-hidden">
          <img src="https://i.pravatar.cc/100" alt="Avatar" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
}
