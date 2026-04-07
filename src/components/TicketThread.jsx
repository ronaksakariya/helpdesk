import { Mail, Eye, MoreHorizontal, Settings, ChevronDown, ChevronLeft, Info } from "lucide-react";
import { MessageComposer } from "./MessageComposer";
import { useTicketContext } from "../context/TicketContext";

export function TicketThread() {
  const { 
    currentTicket: ticket, 
    setIsMobileThreadOpen, 
    setIsDetailPanelOpen 
  } = useTicketContext();

  const onBack = () => setIsMobileThreadOpen(false);
  const onOpenDetails = () => setIsDetailPanelOpen(true);

  if (!ticket) return <div className="flex-1 bg-slate-50" />;

  return (
    <div className="flex flex-col h-full bg-slate-50 min-w-0 pb-16 md:pb-0">

      <div className="px-4 md:px-6 pt-4 pb-4 border-b border-slate-200 bg-white shrink-0 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <button onClick={onBack} className="md:hidden p-1 -ml-1 rounded-md hover:bg-slate-100 text-slate-500">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-slate-800 line-clamp-1">
              {ticket.title}
            </h1>
          </div>
          <div className="flex items-center text-xs text-slate-500 gap-2 md:gap-4 flex-wrap">
            <div className="flex items-center gap-2 ml-7 md:ml-0">
              <Settings className="w-3 h-3 text-purple-600 hidden sm:block" />
              <span className="font-semibold text-slate-700">
                {ticket.id}{" "}
                <span className="font-normal text-slate-400 hidden sm:inline">6969</span>
              </span>
              <span className="text-slate-300">|</span>
              <span>Created {ticket.created}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={onOpenDetails} className="xl:hidden flex items-center justify-center p-1.5 rounded-md hover:bg-slate-100 text-blue-600 font-medium text-sm border-0 border-slate-200 gap-1">
            <Info className="w-5 h-5" />
          </button>

          <div className="items-center gap-3 mr-0 md:mr-4 hidden md:flex">
            <Mail className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" />
            <div className="flex items-center gap-1.5 text-slate-400 cursor-pointer hover:text-slate-600">
              <Eye className="w-4 h-4" />{" "}
              <span className="font-semibold text-[13px]">2</span>
            </div>
            <MoreHorizontal className="w-5 h-5 text-slate-400 cursor-pointer hover:text-slate-600 ml-1" />
            <div className="-space-x-1 ml-4 hidden xl:flex">
              <div className="w-6 h-6 rounded-full border-[1.5px] border-white bg-orange-400 z-10" />
              <div className="w-6 h-6 rounded-full border-[1.5px] border-white bg-slate-300 z-20" />
              <div className="w-6 h-6 rounded-full border-[1.5px] border-white bg-blue-100 flex items-center justify-center z-30">
                <span className="text-[9px] font-bold text-blue-700">DK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 pb-12">
        <MessageComposer />

        <div className="mt-6 flex flex-col gap-4">
          {ticket.messages.map((msg, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm"
            >
              <div className="flex justify-between mb-3">
                <div className="flex gap-3 text-sm items-center">
                  <div className="w-8 h-8 rounded-full bg-orange-200 overflow-hidden border border-slate-100">
                    <img
                      src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-800">
                      {msg.sender}
                    </span>
                    <span className="text-slate-400 text-xs">To {msg.to}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-slate-400 text-xs mt-1">
                    {msg.date}
                  </span>
                  <ChevronDown className="w-4 h-4 text-slate-400 cursor-pointer mt-0.5" />
                </div>
              </div>
              <div className="pl-11 text-slate-800 text-[13px] font-medium leading-relaxed">
                {msg.body}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="flex gap-2 mt-4">
                    {msg.attachments.map((att, idx) => (
                      <div
                        key={idx}
                        className="border border-slate-200 rounded-md bg-slate-50 px-3 py-2 min-w-[140px]"
                      >
                        <div className="font-semibold text-slate-700 text-xs mb-1 truncate max-w-[120px]">
                          {att}
                        </div>
                        <div className="text-slate-500 text-[10px]">
                          16 Jun 2022, 1:30 PM
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
