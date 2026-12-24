import {
  LuCheck,
  LuCheckCheck,
  LuDot,
  LuHeart,
  LuMessageCircle,
} from "react-icons/lu";
import { Link } from "react-router";

export default function Notifications() {
  return (
    <div className="min-h-screen bg-[#f0f2f5] ">
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl">
          <div className="border-b border-slate-200 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                  Notifications
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Realtime updates for likes, comments, shares, and follows.
                </p>
              </div>
              <button
                disabled
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <LuCheckCheck className="h-4 w-4" />
                <span>Mark all as read</span>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:items-center">
              <button className="rounded-full px-4 py-1.5 text-sm font-bold transition bg-[#1877f2] text-white">
                All
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold transition bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                Unread
                <span className="rounded-full px-2 py-0.5 text-xs bg-white text-[#1877f2]">
                  14
                </span>
              </button>
            </div>
          </div>

          <div className="space-y-2 p-3 sm:p-4">
            {/* Like */}
            <div className="group relative flex gap-3 rounded-xl border p-3 transition sm:rounded-2xl sm:p-4 border-[#dbeafe] bg-[#edf4ff]">
              <div className="relative shrink-0">
                <Link className="block cursor-pointer" to={"profile"}>
                  <img
                    src="https://api.dicebear.com/9.x/avataaars/svg?seed=beshoy"
                    alt="beshoy"
                    className="h-11 w-11 rounded-full object-cover"
                  />
                </Link>
                <span className="absolute -bottom-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white ring-2 ring-white text-rose-500">
                  <LuHeart className="h-4 w-4" />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-1.5 sm:gap-2">
                  <p className="text-sm leading-6 text-slate-800">
                    <Link
                      to={"profile"}
                      className="font-extrabold hover:text-[#1877f2] hover:underline"
                    >
                      beshoy
                    </Link>{" "}
                     liked your post
                  </p>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      4h
                    </span>
                    <LuDot className="w-5.5 h-5.5 text-[#1877f2]" />
                  </div>
                </div>
                <p className="mt-0.5 text-sm text-slate-600">Hi🤗🌸</p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-[#1877f2] ring-1 ring-[#dbeafe] transition hover:bg-[#e7f3ff]"
                  >
                    <LuCheck className="h-3.5 w-3.5" />
                    Mark as read
                  </button>
                </div>
              </div>
            </div>

            {/* Comment */}
            <div className="group relative flex gap-3 rounded-xl border p-3 transition sm:rounded-2xl sm:p-4 border-[#dbeafe] bg-[#edf4ff]">
              <div className="relative shrink-0">
                <Link className="block cursor-pointer" to={"profile"}>
                  <img
                    src="https://api.dicebear.com/9.x/avataaars/svg?seed=beshoy"
                    alt="AlaaDevWeb"
                    className="h-11 w-11 rounded-full object-cover"
                  />
                </Link>
                <span className="absolute -bottom-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white ring-2 ring-white text-[#1877f2]">
                  <LuMessageCircle className="h-4 w-4" />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-1.5 sm:gap-2">
                  <p className="text-sm leading-6 text-slate-800">
                    <Link
                      to={"profile"}
                      className="font-extrabold hover:text-[#1877f2] hover:underline"
                    >
                      AlaaDevWeb
                    </Link>{" "}
                    commented on your post
                  </p>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      5h
                    </span>
                    <LuDot className="w-5.5 h-5.5 text-[#1877f2]" />
                  </div>
                </div>
                <p className="mt-0.5 text-sm text-slate-600">Hi🤗🌸</p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-[#1877f2] ring-1 ring-[#dbeafe] transition hover:bg-[#e7f3ff]"
                  >
                    <LuCheck className="h-3.5 w-3.5" />
                    Mark as read
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-sm font-semibold text-slate-500">
                No notifications yet.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
