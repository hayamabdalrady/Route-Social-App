import { LuBookmark, LuEarth, LuNewspaper, LuSparkles } from "react-icons/lu";
const tabs = [
  { id: "feed", label: "Feed", icon: <LuNewspaper /> },
  { id: "myPosts", label: "My Posts", icon: <LuSparkles /> },
  { id: "community", label: "Community", icon: <LuEarth /> },
  { id: "saved", label: "Saved", icon: <LuBookmark /> },
];

export default function LeftSidebar({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  return (
    <aside className="h-fit space-y-3 xl:sticky xl:top-21">
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm xl:grid-cols-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer flex items-center gap-3 rounded-xl px-3.5 py-1.5 text-sm font-bold transition ${
              activeTab === tab.id
                ? "bg-[#e7f3ff] text-[#1877f2]"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
