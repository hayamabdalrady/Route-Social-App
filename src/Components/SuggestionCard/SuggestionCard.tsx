import { LuUserPlus } from "react-icons/lu";

export type SuggestedUser = {
  _id: string;
  name: string;
  username?: string;
  photo?: string;
  followersCount?: number;
};
type Props = {
  user: SuggestedUser;
  showFollowers?: boolean;
  onFollow?: (id: string) => void;
  isFollowing?: boolean;
};

export default function SuggestionCard({
  user,
  showFollowers = false,
  onFollow,
  isFollowing = false,
}: Props) {
  return (
    <div className="rounded-xl border border-slate-200 p-3">
      <div className="flex items-center justify-between gap-3">
        <button
          className="flex min-w-0 items-center gap-3 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
          type="button"
        >
          <img
            src={
              user?.photo ||
              "https://api.dicebear.com/9.x/avataaars/svg?seed=User"
            }
            alt={user?.name || "User"}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900 hover:underline">
              {user.name}
            </p>
            {user.username && (
              <p className="truncate text-xs text-slate-500">
                @{user.username}
              </p>
            )}
          </div>
        </button>

        <button
          type="button"
          disabled={isFollowing}
          onClick={() => onFollow?.(user._id)}
          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]"
        >
          <LuUserPlus className="h-3.5 w-3.5" />
          <span>{isFollowing ? "..." : "Follow"}</span>
        </button>
      </div>

      {showFollowers && typeof user.followersCount === "number" && (
        <span className="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {user.followersCount} followers
        </span>
      )}
    </div>
  );
}
