import { LuUsers, LuSearch } from "react-icons/lu";
import { Link } from "react-router";
import LeftSidebar from "../../Components/LeftSidebar/LeftSidebar";
import RightSidebar from "../../Components/RightSidebar/RightSidebar";
import Posts from "../../Components/Posts/Posts";
import SuggestionCard, {
  type SuggestedUser,
} from "../../Components/SuggestionCard/SuggestionCard";
import axios, { isAxiosError } from "axios";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import CreatePost from "../../Components/CreatePost/CreatePost";

export default function Feed() {
  const auth = useContext(AuthContext);
  const token = auth?.token ?? null;

  const [suggestions, setSuggestions] = useState<SuggestedUser[]>([]);
  const [followingIds, setFollowingIds] = useState<string[]>([]);
  const [suggestionSearch, setSuggestionSearch] = useState<string>("");
  const [showMobileSuggestions, setShowMobileSuggestions] =
    useState<boolean>(false);

  const [activeTab, setActiveTab] = useState("feed");

  useEffect(() => {
    if (!token) {
      setSuggestions([]);
      return;
    }

    let cancelled = false;

    async function getFeedSuggestions() {
      try {
        const { data } = await axios.get(
          "https://route-posts.routemisr.com/users/suggestions?limit=5",
          {
            headers: { token: token ?? "" },
          },
        );

        if (cancelled) return;
        setSuggestions(data?.data?.suggestions ?? []);
      } catch (err) {
        if (cancelled) return;
        if (isAxiosError(err) && err.response?.status === 401) {
          auth?.removeToken?.();
        }
        console.error("Failed to get suggestions:", err);
      }
    }

    getFeedSuggestions();

    return () => {
      cancelled = true;
    };
  }, [token, auth]);

  async function handleFollow(userId: string) {
    if (!token) return;

    setFollowingIds((currentIds) => [...currentIds, userId]);
    try {
      await axios.put(
        `https://route-posts.routemisr.com/users/${userId}/follow`,
        {},
        {
          headers: { token },
        },
      );
      setSuggestions((currentSuggestions) =>
        currentSuggestions.filter((user) => user._id !== userId),
      );
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 401) {
        auth?.removeToken?.();
      }
      console.error("Failed to follow user:", err);
    } finally {
      setFollowingIds((currentIds) => currentIds.filter((id) => id !== userId));
    }
  }

  const filteredSuggestions = suggestions.filter((user) => {
    const searchTerm = suggestionSearch.trim().toLowerCase();
    if (!searchTerm) return true;

    return (
      user.name?.toLowerCase().includes(searchTerm) ||
      user.username?.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_300px]">
          {/* Left Sidebar */}
          <LeftSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Main */}
          <section>
            <div className="space-y-3 xl:hidden">
              <button
                type="button"
                onClick={() => setShowMobileSuggestions((current) => !current)}
                className="inline-flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm"
              >
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <LuUsers className="text-[#1877f2]" />
                  Suggested Friends
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                    {filteredSuggestions.length}
                  </span>
                  <span className="cursor-pointer text-xs font-bold text-[#1877f2]">
                    {showMobileSuggestions ? "Hide" : "Show"}
                  </span>
                </span>
              </button>
              {showMobileSuggestions && (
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
                      value={suggestionSearch}
                      onChange={(e) => setSuggestionSearch(e.target.value)}
                      placeholder="Search friends..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-[#1877f2] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-3">
                    {filteredSuggestions.map((user) => (
                      <SuggestionCard
                        key={user._id}
                        user={user}
                        onFollow={handleFollow}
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
              )}
            </div>

            <CreatePost />

            <Posts activeTab={activeTab} />
          </section>

          {/* Right Sidebar */}
          <RightSidebar
            suggestions={suggestions}
            followingIds={followingIds}
            onFollow={handleFollow}
            search={suggestionSearch}
            onSearchChange={setSuggestionSearch}
          />
        </div>
      </div>
    </div>
  );
}
