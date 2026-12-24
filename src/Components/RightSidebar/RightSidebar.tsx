import { LuSearch, LuUsers } from "react-icons/lu";
import SuggestionCard from "../../Components/SuggestionCard/SuggestionCard";
import { Link } from "react-router";
import type { SuggestedUser } from "../../Types/Posts.type";

type RightSidebarProps = {
  suggestions: SuggestedUser[];
  followingIds: string[];
  onFollow: (userId: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
};

export default function RightSidebar({
  suggestions,
  followingIds,
  onFollow,
  search,
  onSearchChange,
}: RightSidebarProps) {
  const filteredSuggestions = suggestions.filter((user) => {
    const searchTerm = search.trim().toLowerCase();
    if (!searchTerm) return true;

    return (
      user.name?.toLowerCase().includes(searchTerm) ||
      user.username?.toLowerCase().includes(searchTerm)
    );
  });
  return (
    <aside className="hidden h-fit xl:sticky xl:top-21 xl:block">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <LuUsers className="h-4 w-4 text-[#1877f2]" />
            <h3 className="text-base font-extrabold text-slate-900">
              Suggested Friends
            </h3>
          </div>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
            {filteredSuggestions.length}
          </span>
        </div>

        <div className="relative mb-3">
          <LuSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search friends..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-[#1877f2] focus:bg-white"
          />
        </div>

        <div className="space-y-3">
          {filteredSuggestions.map((user) => (
            <SuggestionCard
              key={user._id}
              user={user}
              onFollow={onFollow}
              isFollowing={followingIds.includes(user._id)}
            />
          ))}
        </div>

        <Link
          to="/suggestions"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
        >
          View more
        </Link>
      </div>
    </aside>
  );
}
