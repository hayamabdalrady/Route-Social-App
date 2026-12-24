import { LuArrowLeft, LuUsers, LuSearch } from "react-icons/lu";
import { Link } from "react-router";
import SuggestionCard, {
  type SuggestedUser,
} from "../../Components/SuggestionCard/SuggestionCard";
import { AuthContext } from "../../Context/AuthContext";
import { useContext, useEffect, useState } from "react";
import axios, { isAxiosError } from "axios";

export default function Suggestions() {
  const auth = useContext(AuthContext);
  const token = auth?.token ?? null;

  const [users, setUsers] = useState<SuggestedUser[]>([]);
  const [page, setPage] = useState<number>(1);
  const [numberOfPages, setNumberOfPages] = useState<number>(0);
  const [search, setSearch] = useState<string>("");
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  useEffect(() => {
    if (!token) {
      setUsers([]);
      setNumberOfPages(0);
      setLoadingMore(false);
      return;
    }

    let cancelled = false;

    async function getSuggestions() {
      try {
        const { data } = await axios.get(
          `https://route-posts.routemisr.com/users/suggestions?limit=20&page=${page}`,
          {
            headers: { token: token ?? "" },
          },
        );

        if (cancelled) return;

        const suggestions = data?.data?.suggestions ?? [];
        const pagination = data?.meta?.pagination;

        setUsers((previousUsers) =>
          page === 1 ? suggestions : [...previousUsers, ...suggestions],
        );
        setNumberOfPages(pagination?.numberOfPages ?? 0);
      } catch (err) {
        if (cancelled) return;
        if (isAxiosError(err) && err.response?.status === 401) {
          auth?.removeToken?.();
        }
        console.error("Failed to get suggestions:", err);
      } finally {
        if (!cancelled) {
          setLoadingMore(false);
        }
      }
    }

    getSuggestions();

    return () => {
      cancelled = true;
    };
  }, [page, token, auth]);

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
      setUsers((currentUsers) =>
        currentUsers.filter((user) => user._id !== userId),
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

  const filteredUsers = users.filter((user) => {
    const searchTerm = search.trim().toLowerCase();
    if (!searchTerm) return true;

    return (
      user.name?.toLowerCase().includes(searchTerm) ||
      user.username?.toLowerCase().includes(searchTerm)
    );
  });

  function handleLoadMore() {
    if (loadingMore || page >= numberOfPages) return;

    setLoadingMore(true);
    setPage((previousPage) => previousPage + 1);
  }

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <div className="mx-auto max-w-4xl space-y-4">
          <Link
            to="/feed"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <LuArrowLeft className="h-4 w-4 text-slate-700" />
            <span>Back to feed</span>
          </Link>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LuUsers className="h-5 w-5 text-[#1877f2]" />
                <h1 className="text-xl font-extrabold text-slate-900">
                  All Suggested Friends
                </h1>
              </div>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                {filteredUsers.length}
              </span>
            </div>

            <div className="relative mb-4 block">
              <LuSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or username..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-700 outline-none focus:border-[#1877f2] focus:bg-white"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {filteredUsers.map((user) => (
                <SuggestionCard
                  key={user._id}
                  user={user}
                  showFollowers
                  onFollow={handleFollow}
                  isFollowing={followingIds.includes(user._id)}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleLoadMore}
              disabled={loadingMore || page >= numberOfPages}
              className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
            >
              {loadingMore
                ? "Loading..."
                : page >= numberOfPages
                  ? "No more users"
                  : "Load more users"}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
