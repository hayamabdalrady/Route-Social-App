import { LuArrowLeft, LuCircleAlert, LuRotateCw } from "react-icons/lu";
import PostCard from "../../Components/PostCard/PostCard";
import { Link, useParams } from "react-router";
import { Skeleton } from "@heroui/react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../Context/AuthContext";
import { useContext } from "react";

export default function PostDetails() {
  const{postId} = useParams()
  const { token } = useContext(AuthContext);

  function getPostDetails() {
   
    return axios.get(`https://route-posts.routemisr.com/posts/${postId}`, {
      headers: {
        token: token,
      },
    });
  }

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["posts", postId],
    queryFn: getPostDetails,
    gcTime: 1000 * 60 * 5
  });

  if (isLoading) {
    return (
      <>
        <div className="min-h-screen mx-auto max-w-9/12 space-y-5 mt-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className=" bg-white p-4 rounded-xl border border-slate-200 mt-4 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <Skeleton className="h-12 w-12 shrink-0 rounded-full bg-blue-50" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4 rounded bg-blue-50" />
                  <Skeleton className="h-3 w-2/4 rounded bg-blue-50" />
                </div>
              </div>
              <div className="flex-1 space-y-2 mt-4">
                <Skeleton className="h-4 w-full rounded bg-blue-50" />
                <Skeleton className="h-4 w-3/4 rounded bg-blue-50" />
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <div className="mt-4 rounded-2xl border border-blue-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <LuCircleAlert className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">
          Couldn&apos;t load post
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-500">
          {error.response.data.message}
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
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <div className="mx-auto max-w-3xl space-y-4">
          <Link
            to = {"/feed"}
            className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <LuArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <PostCard post ={data?.data.data.post} key = {data?.data.data.post.postId} />
        </div>
      </div>
    </div>
  );
}
