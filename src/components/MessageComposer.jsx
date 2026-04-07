import { useState } from "react";
import { X, Bold, Italic, Underline, Image as ImageIcon, Paperclip, Smile, ExternalLink, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTicketContext } from "../context/TicketContext";

export function MessageComposer() {
  const { setIsKBFlyoutOpen, addMessage, activeTicketId } = useTicketContext();
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    addMessage(activeTicketId, text);
    setText("");
  };
  
  return (
    <div className="border border-slate-200 rounded-lg bg-white overflow-hidden flex flex-col shadow-sm">
      <div className="flex border-b border-slate-100">
        <button className="px-4 py-2.5 text-[13px] font-semibold text-blue-600 border-b-2 border-blue-600">
          Public Reply
        </button>
        <button className="px-4 py-2.5 text-[13px] font-medium text-slate-500 hover:text-slate-700">
          Private Comment
        </button>
      </div>
      
      <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center text-sm gap-2">
          <span className="text-slate-500 font-medium text-xs">To:</span>
          <div className="bg-slate-200/60 rounded-full px-2 py-0.5 flex items-center gap-1.5 border border-slate-200">
            <div className="w-4 h-4 rounded-full bg-slate-400 overflow-hidden shrink-0" />
            <span className="text-xs font-medium text-slate-700">Allison Westervelt &lt;awestervelt@email.com&gt;</span>
            <X className="w-3 h-3 text-slate-500 cursor-pointer ml-1" />
          </div>
        </div>
        <button className="text-xs font-semibold text-slate-600 hover:text-slate-800">Cc</button>
      </div>

      <div className="p-4">
        <textarea 
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a reply..." 
          className="w-full text-sm outline-none resize-none h-20 placeholder:text-slate-400"
        />
      </div>

      <div className="px-3 py-2 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500 scale-[0.95] origin-left">
          <button className="p-1 hover:bg-slate-200 rounded"><Bold className="w-4 h-4" /></button>
          <button className="p-1 hover:bg-slate-200 rounded"><Italic className="w-4 h-4" /></button>
          <button className="p-1 hover:bg-slate-200 rounded"><Underline className="w-4 h-4" /></button>
          <div className="w-px h-4 bg-slate-300 mx-1"></div>
          <button className="p-1 hover:bg-slate-200 rounded"><ImageIcon className="w-4 h-4" /></button>
          <button className="p-1 hover:bg-slate-200 rounded"><Paperclip className="w-4 h-4" /></button>
          <button className="p-1 hover:bg-slate-200 rounded"><Smile className="w-4 h-4" /></button>
          <button className="p-1 hover:bg-slate-200 rounded"><ExternalLink className="w-4 h-4" /></button>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsKBFlyoutOpen(true)}
            className="text-[12px] font-bold text-slate-600 hover:text-slate-800 flex items-center gap-1.5"
          >
            Add to KB
            <div className="w-3.5 h-3.5 border-2 border-slate-300 rounded-sm" />
          </button>
          <Button onClick={handleSend} size="icon" className="h-7 w-7 bg-blue-600 hover:bg-blue-700 ml-1 rounded-sm">
             <Send className="w-3.5 h-3.5 text-white" />
          </Button>
        </div>
      </div>
    </div>
  );
}
