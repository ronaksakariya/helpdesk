import { X, ChevronRight, ChevronDown, CheckCircle2, User, Plus, Calendar, Tag as TagIcon, XCircle } from "lucide-react";
import { useTicketContext } from "../context/TicketContext";

export function TicketDetailPanel() {
  const { 
    currentTicket: ticket, 
    linkedTickets, 
    isLinkedExpanded, 
    setIsLinkedExpanded, 
    setIsDetailPanelOpen,
    updateTicket
  } = useTicketContext();

  const onClose = () => setIsDetailPanelOpen(false);
  const onToggleLinkedTickets = () => setIsLinkedExpanded(!isLinkedExpanded);
  const isLinkedTicketsExpanded = isLinkedExpanded;

  if (!ticket) return null;

  const cycleStatus = () => {
    const statuses = ['To Do', 'In Progress', 'Done', 'Past Due'];
    const idx = statuses.indexOf(ticket.status);
    const nextStatus = statuses[(idx >= 0 ? idx + 1 : 0) % statuses.length];
    updateTicket(ticket.id, { status: nextStatus });
  };

  const cyclePriority = () => {
    const priorities = ['Low', 'Medium', 'High', 'Urgent'];
    const idx = priorities.indexOf(ticket.priority);
    const nextPriority = priorities[(idx >= 0 ? idx + 1 : 0) % priorities.length];
    updateTicket(ticket.id, { priority: nextPriority });
  };

  return (
    <div className="w-full h-full md:w-[300px] bg-white md:border-l border-slate-200 flex flex-col shrink-0 overflow-y-auto">

      <div className="flex items-center justify-between px-4 h-[69px] border-b border-slate-200 shrink-0">
        <div className="bg-blue-600 flex items-center text-white rounded-md overflow-hidden cursor-pointer" onClick={cycleStatus}>
          <div className="px-4 py-1.5 text-sm font-semibold border-r border-blue-500 min-w-[70px] text-center">{ticket.status}</div>
          <div className="px-2.5 py-1.5 flex items-center justify-center hover:bg-blue-700 transition">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded text-slate-500">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-5 text-[13px]">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-800">Priority</label>
          <div onClick={cyclePriority} className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-1.5 cursor-pointer hover:border-slate-300 transition hover:bg-slate-50/50">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full border-2 ${ticket.priority === 'Urgent' ? 'border-red-600' : ticket.priority === 'High' ? 'border-orange-500' : ticket.priority === 'Low' ? 'border-slate-400' : 'border-green-500'}`} />
              <span className="font-semibold text-slate-700">{ticket.priority}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center text-xs">
            <label className="font-bold text-slate-800">Assigned To</label>
            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">Assign to me</span>
          </div>
          <div className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-1.5 cursor-pointer hover:border-slate-300 transition hover:bg-slate-50/50">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full overflow-hidden border border-slate-100">
                <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="avatar" />
              </div>
              <span className="font-semibold text-slate-700">{ticket.assignee}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-800">Project</label>
          <div className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-1.5 cursor-pointer hover:border-slate-300 transition hover:bg-slate-50/50">
            <span className="font-semibold text-slate-700">{ticket.project}</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-800">Ticket Type</label>
          <div className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-1.5 cursor-pointer hover:border-slate-300 transition hover:bg-slate-50/50">
            <div className="flex items-center gap-2">
              <div className="text-blue-600 bg-blue-100 p-0.5 rounded">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-slate-700">{ticket.type}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-800">Due Date</label>
          <div className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-1.5 cursor-pointer hover:border-slate-300 transition hover:bg-slate-50/50">
            <div className="flex items-center gap-2 text-slate-400 font-medium">
              <Calendar className="w-4 h-4" />
              <span>mm/dd/yyyy</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-800">Reporter</label>
          <div className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-1.5 cursor-pointer hover:border-slate-300 transition hover:bg-slate-50/50">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full overflow-hidden border border-slate-100">
                <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="avatar" />
              </div>
              <span className="font-semibold text-slate-700">{ticket.reporter}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-800">Tags</label>
          <div>
            <button className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-full px-3 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100">
              Add Tag <Plus className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 text-xs font-bold text-slate-800 mt-2">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 hover:bg-slate-50 cursor-pointer">
          <span className="uppercase tracking-wider">Tasks</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 hover:bg-slate-50 cursor-pointer">
          <span className="uppercase tracking-wider">Collected Fields</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>
        <div className="flex flex-col border-b border-slate-200">
          <div className="flex items-center justify-between px-4 py-3 hover:bg-slate-50 cursor-pointer transition" onClick={onToggleLinkedTickets}>
            <div className="flex items-center gap-3 uppercase tracking-wider">
              Linked Tickets 
              <span className="bg-slate-200 text-slate-600 rounded px-1.5 py-0.5 text-[10px] font-bold">2</span>
            </div>
            {isLinkedTicketsExpanded ? (
               <ChevronDown className="w-4 h-4 text-slate-400" />
            ) : (
               <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </div>
          {isLinkedTicketsExpanded && (
            <div className="bg-slate-50/70 py-4 px-4 border-t border-slate-200 space-y-3">
              {linkedTickets.map(lt => (
                <div key={lt.id} className="bg-white border text-sm border-slate-200 p-3 rounded flex flex-col gap-2 shadow-sm">
                  <div className="flex items-center justify-between">
                     <div className="flex gap-2 items-center">
                       <span className="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded text-[11px] font-bold border border-amber-200 tracking-wide">{lt.id}</span>
                       <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${lt.status === 'To Do' ? 'text-blue-700 bg-blue-100' : 'text-green-700 bg-green-100'}`}>{lt.status}</span>
                     </div>
                     <div className="flex items-center gap-2">
                       <div className="flex -space-x-1">
                          <div className="w-5 h-5 rounded-full bg-orange-200 border border-white" />
                          <div className="w-5 h-5 rounded-full bg-slate-300 border border-white" />
                       </div>
                       <X className="w-4 h-4 text-slate-400 cursor-pointer hover:text-red-500" />
                     </div>
                  </div>
                  <div className="text-slate-800 font-semibold text-xs mt-1">{lt.title}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 hover:bg-slate-50 cursor-pointer">
          <span className="uppercase tracking-wider">History</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </div>
  );
}
