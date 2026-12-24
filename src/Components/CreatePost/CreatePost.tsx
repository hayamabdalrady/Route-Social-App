import { useContext, useEffect, useRef, useState } from "react";
import {
  LuEarth,
  LuChevronDown,
  LuImage,
  LuSmile,
  LuSend,
} from "react-icons/lu";
import { AuthContext } from "../../Context/AuthContext";
import EmojiPicker, { type EmojiClickData } from "emoji-picker-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios, { isAxiosError } from "axios";
import toast from "react-hot-toast";

const DEFAULT_AVATAR =
  "https://api.dicebear.com/9.x/avataaars/svg?seed=Hayam";

export default function CreatePost() {
  const auth = useContext(AuthContext);
  const token = auth?.token ?? null;
  const user = auth?.user ?? null;

  const PostContent = useRef<HTMLTextAreaElement>(null);
  const PostImage = useRef<HTMLInputElement>(null);
  const pickerWrapperRef = useRef<HTMLDivElement>(null);

  const queryClient = useQueryClient();

  const [privacy, setPrivacy] = useState("public");
  const [hasContent, setHasContent] = useState(false);
  const [isEmojiOpen, setIsEmojiOpen] = useState(false);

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
    const textarea = PostContent.current;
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

  function handleAddPost() {
    const formData = new FormData();
    formData.append("body", PostContent.current?.value ?? "");

    const file = PostImage.current?.files?.[0];
    if (file) {
      formData.append("image", file);
    }

    formData.append("privacy", privacy);

    return axios.post(`https://route-posts.routemisr.com/posts`, formData, {
      headers: {
        token: token ?? "",
      },
    });
  }

  const { mutate, isPending } = useMutation({
    mutationFn: handleAddPost,
    onSuccess: (data) => {
      toast.success(data.data?.message ?? "Post created");
      if (PostContent.current) PostContent.current.value = "";
      if (PostImage.current) PostImage.current.value = "";
      setHasContent(false);
      setIsEmojiOpen(false);
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Failed to create post");
      }
    },
  });

  const displayName = user?.name || "User";
  const firstName = user?.name?.trim()?.split(" ")[0] || "there";

  return (
    <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm xl:mt-0">
      <div className="mb-3 flex items-start gap-3">
        <img
          src={user?.photo || DEFAULT_AVATAR}
          alt={displayName}
          className="h-11 w-11 rounded-full object-cover"
        />
        <div className="flex-1">
          <p className="text-base font-extrabold text-slate-900">
            {displayName}
          </p>
          <div className="relative mt-1 inline-flex items-center gap-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
            <LuEarth />
            <select
              value={privacy}
              onChange={(e) => setPrivacy(e.target.value)}
              className="cursor-pointer bg-transparent pr-4 outline-none"
            >
              <option value="Public">Public</option>
              <option value="Friends">Friends</option>
              <option value="Only me">Only me</option>
            </select>
            <LuChevronDown className="pointer-events-none absolute right-2 h-2.5 w-2.5 text-slate-400" />
          </div>
        </div>
      </div>

      <div className="relative">
        <textarea
          ref={PostContent}
          rows={4}
          onChange={(e) => setHasContent(Boolean(e.target.value.trim()))}
          placeholder={`What's on your mind, ${firstName}?`}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[17px] leading-relaxed text-slate-800 outline-none transition focus:border-[#1877f2] focus:bg-white"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <div ref={pickerWrapperRef} className="relative flex items-center gap-2">
          <label className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
            <LuImage className="h-4.5 w-4.5 text-emerald-600" />
            <span className="hidden sm:inline">Photo/video</span>
            <input
              ref={PostImage}
              className="hidden"
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files?.[0]) setHasContent(true);
              }}
            />
          </label>

          <button
            type="button"
            onClick={() => setIsEmojiOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            <LuSmile className="h-4.5 w-4.5 text-amber-500" />
            <span className="hidden sm:inline">Feeling/activity</span>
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

        <div className="flex items-center gap-3">
          <button
            onClick={() => mutate()}
            type="button"
            disabled={isPending || !hasContent || !token}
            className="flex items-center gap-2 rounded-lg bg-[#1877f2] px-5 py-2 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#166fe5] disabled:opacity-60"
          >
            {isPending? "Posting...": "Post"}
            <LuSend className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
