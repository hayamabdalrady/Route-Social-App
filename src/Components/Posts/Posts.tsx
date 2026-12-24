import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios, { isAxiosError } from "axios";
import type { Post } from "../../Types/Posts.type";
import PostCard from "../PostCard/PostCard";
import { Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { LuCircleAlert, LuRotateCw } from "react-icons/lu";

type UrlType = {
  feed: string;
  myPosts: (userId: string) => string;
  community: string;
  saved: string;
};

const UrlS: UrlType = {
  feed: "https://route-posts.routemisr.com/posts/feed?only=following&limit=50",
  myPosts: (userId: string) =>
    `https://route-posts.routemisr.com/users/${userId}/posts`,
  community: "https://route-posts.routemisr.com/posts",
  saved: "https://route-posts.routemisr.com/users/bookmarks",
};

export default function Posts({ activeTab }: { activeTab: string }) {
  const auth = useContext(AuthContext);
  const token = auth?.token ?? null;
  const userId = auth?.userId ?? null;

  const isValidTab =
    activeTab === "feed" ||
    activeTab === "community" ||
    activeTab === "saved" ||
    (activeTab === "myPosts" && Boolean(userId));

  async function getAllPosts() {
    let url = "";

    if (activeTab === "myPosts") {
      if (!userId) {
        throw new Error("User ID is missing");
      }
      url = UrlS.myPosts(userId);
    } else if (activeTab === "feed") {
      url = UrlS.feed;
    } else if (activeTab === "community") {
      url = UrlS.community;
    } else if (activeTab === "saved") {
      url = UrlS.saved;
    } else {
      throw new Error("Invalid tab");
    }

    const response = await axios.get(url, {
      headers: {
        token: token ?? "",
      },
    });

    return response;
  }

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["posts", activeTab, userId],
    queryFn: getAllPosts,
    enabled: Boolean(token) && isValidTab,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const postsList: Post[] =
    data?.data?.data?.posts ?? data?.data?.posts ?? [];

  if (isLoading) {
    return (
      <div className="mt-3 w-full space-y-5">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="h-12 w-12 shrink-0 rounded-full bg-blue-50" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4 rounded bg-blue-50" />
                <Skeleton className="h-3 w-2/4 rounded bg-blue-50" />
              </div>
            </div>
            <div className="mt-4 flex-1 space-y-2">
              <Skeleton className="h-4 w-full rounded bg-blue-50" />
              <Skeleton className="h-4 w-3/4 rounded bg-blue-50" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    const errorMessage = isAxiosError(error)
      ? error.response?.data?.message ?? error.message
      : error instanceof Error
        ? error.message
        : "Failed to load posts";

    return (
      <div className="mt-4 rounded-2xl border border-blue-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <LuCircleAlert className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">
          Couldn&apos;t load posts
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-500">
          {errorMessage}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1877f2] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#166fe5]"
        >
          <LuRotateCw className="h-3.5 w-3.5" />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {postsList.length > 0 ? (
        <>
          {postsList.map((post: Post) => (
            <PostCard key={post._id} post={post} />
          ))}
          <div className="flex min-h-10 items-center justify-center">
            <span className="text-xs font-semibold text-slate-400">
              You reached the end
            </span>
          </div>
        </>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
            No posts yet. Be the first one to publish.
          </div>
        </div>
      )}
    </div>
  );
}
