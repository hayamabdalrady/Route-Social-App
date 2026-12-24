import {
  LuChevronDown,
  LuEllipsis,
  LuImage,
  LuSendHorizontal,
  LuSmile,
  LuTrash2,
} from "react-icons/lu";
import type { Comment } from "../../Types/Comment.type";
import { timeAgo } from "../PostCard/PostCard";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios, { isAxiosError } from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import EmojiPicker, { type EmojiClickData } from "emoji-picker-react";

type CommentProps = {
  postId: string;
  commentsCount: number;
};

export default function Comment({ postId, commentsCount }: CommentProps) {
  const { token, user } = useContext(AuthContext);
  const [hasContent, setHasContent] = useState(false);

  const [isEmojiOpen, setIsEmojiOpen] = useState(false);

  const CommentContent = useRef<HTMLTextAreaElement>(null);
  const CommentImage = useRef<HTMLInputElement>(null);
  const pickerWrapperRef = useRef<HTMLDivElement>(null);

  const queryClient = useQueryClient();

  function getAllComments() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,
      {
        headers: { token: token },
      },
    );
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ["comments", postId],
    queryFn: getAllComments,
  });

  const commentsList: Comment[] = data?.data?.data?.comments ?? [];
  
  function handleAddComment() {
    const formData = new FormData();
    formData.append("content", CommentContent.current?.value ?? "");
    const file = CommentImage.current?.files?.[0];

    if (file) {
      formData.append("image", file);
    }

    return axios.post(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      formData,
      {
        headers: {
          token: token,
        },
      },
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: handleAddComment,
    onSuccess: (data) => {
      toast.success(data.data?.message ?? "Comment created");
      if (CommentContent.current) CommentContent.current.value = "";
      setHasContent(false);
      setIsEmojiOpen(false);
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Failed to create comment",
        );
      }
    },
  });

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        pickerWrapperRef.current &&
        !pickerWrapperRef.current.contains(e.target as Node)
      ) {
        setIsEmojiOpen(false);
      }
    }

    if (isEmojiOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isEmojiOpen]);

  function handleEmojiClick(emojiData: EmojiClickData) {
    const textarea = CommentContent.current;
    if (!textarea) return;
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    const nextValue =
      textarea.value.slice(0, start) +
      emojiData.emoji +
      textarea.value.slice(end);

    textarea.value = nextValue;
    setHasContent(Boolean(nextValue.trim()));

    requestAnimationFrame(() => {
      textarea.focus();
      const nextCursor = start + emojiData.emoji.length;
      textarea.setSelectionRange(nextCursor, nextCursor);
    });
  }
  return (
    <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
        <div className="flex items-center gap-2">
          <p className="text-sm font-extrabold tracking-wide text-slate-700">
            Comments
          </p>
          <span className="rounded-full bg-[#e7f3ff] px-2 py-0.5 text-[11px] font-bold text-[#1877f2]">
            {commentsCount}
          </span>
        </div>

        <div className="relative flex items-center">
          <select className="appearance-none rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-2.5 pr-7 text-xs font-bold text-slate-700 outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:bg-white focus:ring-2">
            <option value="relevant">Most relevant</option>
            <option value="newest">Newest</option>
          </select>
          <LuChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-500" />
        </div>
      </div>

      {isLoading ? (
        <p className="text-xs font-semibold text-slate-500">
          Loading comments...
        </p>
      ) : isError ? (
        <p className="text-xs font-semibold text-rose-600">
          Failed to load comments.
        </p>
      ) : (
        <>
          <div className="space-y-3">
            {commentsList.map((comment: Comment) => (
              <div
                key={comment._id}
                className="relative flex items-start gap-2"
              >
                <img
                  src={comment.commentCreator.photo}
                  alt={comment.commentCreator.name}
                  className="mt-0.5 h-8 w-8 rounded-full object-cover"
                />

                <div className="min-w-0 flex-1">
                  <div className="inline-block max-w-full rounded-2xl bg-[#f0f2f5] px-3 py-2">
                    <p className="text-xs font-bold text-slate-900">
                      {comment.commentCreator.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      @{comment.commentCreator.username}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
                      {comment.content}
                    </p>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between px-1">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-semibold text-slate-400">
                        {timeAgo(comment.createdAt ?? "")}
                      </span>
                      <button
                        type="button"
                        className="text-xs font-semibold text-slate-500 hover:underline disabled:opacity-60"
                      >
                        Like ({comment.likes?.length ?? 0})
                      </button>
                      <button
                        type="button"
                        className="text-xs font-semibold text-slate-500 transition hover:text-[#1877f2] hover:underline disabled:opacity-60"
                      >
                        Reply
                      </button>
                    </div>

                    <div className="relative">
                      <button
                        type="button"
                        className="cursor-pointer rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                      >
                        <LuEllipsis />
                      </button>
                      <div className="hidden absolute right-0 z-20 mt-1 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
                        <button
                          type="button"
                          className="flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50"
                        >
                          <LuTrash2 />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-start gap-2">
            <img
              className="h-9 w-9 rounded-full object-cover"
              src={
                user?.photo ||
                "https://api.dicebear.com/9.x/avataaars/svg?seed=Hayam"
              }
              alt={user?.name || "User"}
            />
            <div className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white">
              <textarea
                ref={CommentContent}
                className="max-h-35 min-h-10 w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-slate-500"
                onChange={(e) => setHasContent(Boolean(e.target.value.trim()))}
                placeholder={`Comment as ${user.name}...`}
                rows={1}
              />
              <div className="mt-1 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600">
                    <LuImage />
                    <input
                      ref={CommentImage}
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files?.[0]) setHasContent(true);
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsEmojiOpen((prev) => !prev)}
                    className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-amber-500"
                  >
                    <LuSmile />
                  </button>
                  {isEmojiOpen && (
                    <div className="absolute top-full left-0 z-50 mt-2 shadow-2xl">
                      <EmojiPicker
                        onEmojiClick={handleEmojiClick}
                        lazyLoadEmojis
                        searchPlaceholder="Search"
                        width={340}
                        height={420}
                      />
                    </div>
                  )}
                </div>
                <button
                  onClick={() => mutate()}
                  type="button"
                  disabled={isPending || !hasContent}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#9ec5ff] disabled:opacity-100"
                >
                  <LuSendHorizontal />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
