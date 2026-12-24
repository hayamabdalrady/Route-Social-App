import {
  LuBookmark,
  LuEarth,
  LuEllipsis,
  LuMessageCircle,
  LuRepeat2,
  LuShare2,
  LuSquarePen,
  LuThumbsUp,
  LuTrash2,
  LuUsers,
  LuX,
} from "react-icons/lu";
import { Link } from "react-router";
import { intervalToDuration } from "date-fns";
import type { Post } from "../../Types/Posts.type";
import { useContext, useEffect, useRef, useState } from "react";
import { Button, Modal } from "@heroui/react";
import Comments from "../Comments/Comments";
import { AuthContext } from "../../Context/AuthContext";
import axios, { isAxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function timeAgo(date: string | Date) {
  const duration = intervalToDuration({
    start: new Date(date),
    end: new Date(),
  });

  if (duration.years) return `${duration.years}y`;
  if (duration.months) return `${duration.months}mo`;
  if (duration.days) return `${duration.days}d`;
  if (duration.hours) return `${duration.hours}h`;
  if (duration.minutes) return `${duration.minutes}m`;
  return "now";
}

export default function PostCard({ post }: { post: Post }) {
  const { token, userId } = useContext(AuthContext);
  const [isImageOpen, setImageOpen] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const queryClient = useQueryClient();

  function handleShowComments(commentCount: number) {
    if (commentCount > 0) {
      setShowAllComments(true);
    }
  }

  function handleDeletePost() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${post._id}`, {
      headers: {
        token: token,
      },
    });
  }
  const { mutate } = useMutation({
    mutationFn: handleDeletePost,
    onSuccess: (data) => {
      toast.success(data.data?.message ?? "Post deleted");
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Failed to delete post");
      }
    },
  });

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  return (
    <>
      <article className="overflow-visible rounded-xl border border-slate-200 bg-white mt-4 shadow-sm">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Link
              to={`/profile/${post.user._id}`}
              className="shrink-0"
              data-discover="true"
            >
              <img
                src={post.user.photo}
                alt={post.user.name}
                className="h-11 w-11 rounded-full object-cover"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                to={`/profile/${post.user._id}`}
                className="truncate text-sm font-bold text-foreground hover:underline"
                data-discover="true"
              >
                {post.user.name}
              </Link>
              <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
                @{post.user.username} .
                <Link
                  to={`/post-details/${post._id}`}
                  className="rounded px-0.5 py-0.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 hover:underline"
                >
                  {timeAgo(post.createdAt)}
                </Link>
                <span className="mx-1">·</span>
                <span
                  className="inline-flex items-center gap-1 
                  rounded-md px-1 py-0.5"
                >
                  <LuEarth />
                  {post.privacy}
                </span>
                {/* <span className="relative inline-flex items-center">
                  <button
                    className="inline-flex items-center gap-1 cursor-pointer rounded-md px-1 py-0.5 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                    type="button"
                  >
                    <LuEarth />
                    {post.privacy}
                    <LuChevronDown />
                  </button>
                  <div className="hidden absolute left-0 top-[calc(100%+6px)] z-30 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                        <button
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          type="button"
                        >
                          <LuEarth />
                          {post.privacy}
                        </button>
                        <button
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          type="button"
                        >
                          <LuUsers />
                          {post.privacy}
                        </button>
                        <button
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          type="button"
                        >
                          <LuLock />
                          {post.privacy}
                        </button>
                      </div>
                </span> */}
              </div>
            </div>
            <div ref={menuRef} className="relative">
              <button
                onClick={() => setIsMenuOpen((prev) => !prev)}
                type="button"
                className="cursor-pointer rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              >
                <LuEllipsis className="h-5 w-5" />
              </button>
              {isMenuOpen && (
                <div className=" absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                    }}
                    className="cursor-pointer flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <LuBookmark className="h-4 w-4 shrink-0 text-slate-600" />
                    Save post
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                    }}
                    className="cursor-pointer flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <LuSquarePen className="h-4 w-4 shrink-0 text-slate-600" />
                    Edit post
                  </button>

                  {userId === post.user._id && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsMenuOpen(false);
                        mutate();
                      }}
                      className="cursor-pointer flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <LuTrash2 className="h-4 w-4 shrink-0 text-rose-600" />
                      Delete post
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="mt-3">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
              {post.body}
            </p>
          </div>
        </div>

        {post.image && (
          <div className="max-h-155 overflow-hidden border-y border-slate-200">
            <button
              onClick={() => setImageOpen(true)}
              className="group relative block w-full cursor-zoom-in"
              type="button"
            >
              <img
                src={post.image}
                alt={post.user.name}
                className="w-full object-cover"
              />
              <span className="cursor-pointer absolute inset-0 bg-black/0 transition group-hover:bg-black/10"></span>
            </button>
          </div>
        )}
        {isImageOpen && (
          <div
            onClick={() => setImageOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <button
              onClick={() => setImageOpen(false)}
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
            >
              <LuX className="w-5 h-5" />
            </button>
            <img
              src={post.image}
              alt={post.user.name}
              className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
            />
          </div>
        )}

        <div className="px-4 pb-2 pt-3 text-sm text-slate-500">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {post.likes?.length > 0 ? (
                <Modal>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1877f2] text-white">
                    <LuThumbsUp className="h-3 w-3" />
                  </span>
                  <Button
                    className="p-0 h-auto min-w-0 font-semibold transition cursor-pointer bg-transparent text-gray-500 hover:text-[#1877f2] hover:underline"
                    variant="secondary"
                  >
                    {post.likes.length} likes
                  </Button>
                  <Modal.Backdrop>
                    <Modal.Container className="bg-slate-600/40 items-start pt-10 sm:items-center sm:pt-0">
                      <Modal.Dialog className="mt-50 w-full max-w-130 rounded-2xl border border-slate-200 bg-white shadow-2xl">
                        <Modal.CloseTrigger className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition bg-white hover:bg-slate-100 hover:text-slate-700" />
                        <Modal.Header className="flex items-start justify-between border-b border-slate-200  pb-3">
                          <Modal.Heading className="flex items-center gap-2">
                            <LuUsers className="w-5 h-5 text-[#1877f2]" />
                            <h4 className="text-xl font-extrabold text-slate-900">
                              People who reacted
                            </h4>
                          </Modal.Heading>
                        </Modal.Header>
                        <Modal.Body className="max-h-105 overflow-y-auto px-2 py-2">
                          <div className="space-y-1">
                            <Link
                              to={`/profile/${post.user._id}`}
                              className="cursor-pointer flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-slate-100"
                              data-discover="true"
                            >
                              <img
                                src={post.user.photo}
                                alt={post.user.name}
                                className="h-11 w-11 rounded-full object-cover"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-slate-900">
                                  {post.user.name}
                                </p>
                                <p className="truncate text-xs text-slate-500">
                                  {" "}
                                  @{post.user.username}
                                </p>
                              </div>
                            </Link>
                          </div>
                        </Modal.Body>
                        <Modal.Footer className="border-t border-slate-200 px-4 py-3">
                          <button
                            type="button"
                            className="cursor-pointer w-full rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
                          >
                            Load More
                          </button>
                        </Modal.Footer>
                      </Modal.Dialog>
                    </Modal.Container>
                  </Modal.Backdrop>
                </Modal>
              ) : (
                <>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1877f2] text-white">
                    <LuThumbsUp className="h-3 w-3" />
                  </span>
                  <button
                    type="button"
                    className="font-semibold transition cursor-pointer"
                  >
                    0 likes
                  </button>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
              <span className="inline-flex items-center gap-1">
                <LuRepeat2 className="h-3.5 w-3.5" />
                {post.sharesCount} shares
              </span>
              <span>{post.commentsCount} comments</span>
              <Link
                to={`/post-details/${post._id}`}
                className="cursor-pointer rounded-md px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
              >
                View details
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-4 border-t border-slate-200"></div>

        <div className="grid grid-cols-3 gap-1 p-1">
          <button
            type="button"
            className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100"
          >
            <LuThumbsUp className="h-4 w-4" />
            <span>Like</span>
          </button>

          <button
            type="button"
            className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100"
          >
            <LuMessageCircle className="h-4 w-4" />
            <span>Comment</span>
          </button>

          <button
            type="button"
            className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100"
          >
            <LuShare2 className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
        {post.commentsCount > 0 && (
          <>
            {showAllComments ? (
              <Comments postId={post._id} commentsCount={post.commentsCount} />
            ) : (
              <>
                <div className="mx-4 mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    Top Comment
                  </p>

                  <div className="flex items-start gap-2">
                    <img
                      src={post.topComment?.commentCreator.photo}
                      alt={post.topComment?.commentCreator.name}
                      className="h-8 w-8 rounded-full object-cover"
                    />

                    <div className="min-w-0 flex-1 rounded-2xl bg-white px-3 py-2">
                      <p className="truncate text-xs font-bold text-slate-900">
                        {post.topComment?.commentCreator.name}
                      </p>
                      <p className="mt-0.5 whitespace-pre-wrap text-sm text-slate-700">
                        {post.topComment?.content}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleShowComments(post.commentsCount)}
                    className="cursor-pointer mt-2 text-xs font-bold text-[#1877f2] hover:underline"
                  >
                    View all comments
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </article>
    </>
  );
}
