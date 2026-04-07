import { icons } from "@/data/mockData";

export function IconNav() {
  return (
    <nav className="fixed bottom-0 w-full h-16 bg-slate-900 border-t border-slate-800 flex flex-row items-center justify-around z-50 md:relative md:w-14 md:h-auto md:flex-col md:justify-start md:border-r md:border-t-0 md:py-4 md:gap-3 shrink-0 overflow-visible md:overflow-y-auto">
      {icons.map((item, i) => {
        const Icon = item.icon;
        const displayClass = i >= 5 ? "hidden md:flex" : "flex";

        if (item.isSpecial) {
          return (
            <button
              key={i}
              className={`w-9 h-9 rounded-md items-center justify-center md:mb-2 ${item.color} ${displayClass}`}
            >
              <Icon className="w-5 h-5" />
            </button>
          );
        }
        return (
          <button
            key={i}
            className={`w-10 h-10 rounded-md items-center justify-center hover:bg-slate-800 transition-colors ${item.active ? "bg-blue-600 text-white" : "text-slate-400"} ${displayClass}`}
          >
            <Icon className="w-5 h-5" />
          </button>
        );
      })}
    </nav>
  );
}
