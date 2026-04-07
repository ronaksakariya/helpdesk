import { useState } from "react";
import { ArrowLeft, BookOpen, Plus, Copy, Trash2, ChevronDown, Calendar } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export function AddToKBFlyout({ onBack }) {
  const [inquiry, setInquiry] = useState("This is populated automatically with ticket inquiry");
  const [response, setResponse] = useState("");

  const handleSave = () => {
    if (!inquiry.trim() || !response.trim()) {
      alert("Please fill out both the inquiry and the response.");
      return;
    }
    
    alert("Knowledge Base article created successfully!");
    setInquiry("This is populated automatically with ticket inquiry");
    setResponse("");
    onBack();
  };

  return (
    <div className="w-[300px] bg-white border-l border-slate-200 flex flex-col shrink-0 absolute right-0 top-0 bottom-0 shadow-xl z-20">

      <div className="px-5 pt-5 pb-4 border-b border-slate-200">
        <button onClick={onBack} className="text-blue-600 text-[13px] font-semibold flex items-center hover:underline mb-3">
          <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back
        </button>
        <div className="flex items-center text-lg font-bold text-slate-800">
          <BookOpen className="w-5 h-5 text-blue-600 mr-2" />
          Create New Knowledge
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24">

        <div className="mb-6">
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-[13px] font-bold text-slate-800">New Inquiry <span className="text-red-500">*</span></label>
            <button className="text-blue-600 hover:bg-blue-50 p-1.5 rounded-md transition">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="border border-slate-200 rounded-md p-3 focus-within:border-blue-500 shadow-sm">
            <textarea 
              value={inquiry}
              onChange={(e) => setInquiry(e.target.value)}
              className="w-full text-[13px] outline-none resize-none h-14 text-slate-800 bg-transparent font-medium"
            />
            <div className="flex justify-between items-center mt-3">
              <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-200">
                 <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="avatar" />
              </div>
              <div className="flex gap-3 text-slate-400">
                <button className="hover:text-slate-600"><Plus className="w-4 h-4 border border-slate-300 rounded-sm p-0.5" /></button>
                <button className="hover:text-red-500" onClick={() => setInquiry("")}><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>


        <div className="mb-5">
          <div className="mb-1.5">
             <label className="text-[13px] font-bold text-slate-800">New Response <span className="text-red-500">*</span></label>
          </div>
          <div className="border border-slate-200 rounded-md p-3 focus-within:border-blue-500 shadow-sm bg-white">
            <textarea 
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Add a response..."
              className="w-full text-[13px] outline-none resize-none h-14 text-slate-800 bg-transparent placeholder:text-slate-400"
            />
            <div className="flex justify-between items-center mt-3">
              <div className="w-6 h-6 rounded-full overflow-hidden bg-orange-200 border border-slate-200">
                 <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="avatar" />
              </div>
              <div className="flex gap-3 text-slate-400">
                <button className="hover:text-slate-600"><Plus className="w-4 h-4 border border-slate-300 rounded-sm p-0.5" /></button>
                <button className="hover:text-red-500" onClick={() => setResponse("")}><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
          <p className="text-[11px] font-semibold text-slate-500 mt-2 leading-relaxed">Tip: Capacity works best with answers that are short and specific.</p>
        </div>


        <div className="mb-5">
           <label className="text-[13px] font-bold text-slate-800 mb-1.5 block">Save To <span className="text-red-500">*</span></label>
           <div className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-2 cursor-pointer hover:border-slate-300 bg-slate-50/50">
              <span className="text-slate-500 text-[13px] font-medium">Choose a dialogue...</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
           </div>
        </div>


        <div className="mb-6">
           <label className="text-[13px] font-bold text-slate-800 mb-1.5 block">Expiration</label>
           <div className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-2 cursor-pointer hover:border-slate-300 bg-slate-50/50">
              <div className="flex gap-2 items-center text-slate-400 text-[13px]">
                <Calendar className="w-4 h-4" />
                <span className="font-medium">mm/dd/yyyy</span>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
           </div>
        </div>


        <div className="flex items-center justify-between py-2">
          <label className="text-[13px] font-bold text-slate-800">Autocomplete</label>
          <div className="flex items-center gap-2 border border-slate-200 px-3 py-1.5 rounded-md">
            <span className="text-[13px] font-semibold text-slate-700">On</span>
            <Switch defaultChecked />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 bg-slate-50 flex gap-3 pb-8">
        <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs h-9 flex-1">Save to KB</Button>
        <Button variant="outline" className="border-slate-200 text-blue-600 font-bold bg-white text-xs h-9 hover:bg-slate-50 flex-1 shadow-sm">Save Local Draft</Button>
      </div>
    </div>
  );
}
