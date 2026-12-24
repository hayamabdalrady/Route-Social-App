import {
  LuExpand,
  LuCamera,
  LuUsers,
  LuMail,
  LuFileText,
  LuBookmark,
  LuThumbsUp,
  LuRepeat2,
  LuMessageCircle,
  LuClock,
  LuArrowLeft,
} from "react-icons/lu";

export default function Profile() {
  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <div className="space-y-5 sm:space-y-6">
          <button
                      type="button"
                      className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                    >
                      <LuArrowLeft className="w-4 h-4" />
                      Back
                    </button>
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,.06)] sm:rounded-[28px]">
            <div className="group/cover relative h-44 bg-[linear-gradient(112deg,#0f172a_0%,#1e3a5f_36%,#2b5178_72%,#5f8fb8_100%)] sm:h-52 lg:h-60">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_24%,rgba(255,255,255,.14)_0%,rgba(255,255,255,0)_36%)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(186,230,253,.22)_0%,rgba(186,230,253,0)_44%)]"></div>
              <div className="absolute -left-16 top-10 h-36 w-36 rounded-full bg-white/8 blur-3xl"></div>
              <div className="absolute right-8 top-6 h-48 w-48 rounded-full bg-[#c7e6ff]/10 blur-3xl"></div>
              <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/25 to-transparent"></div>
              <div className="pointer-events-none absolute right-2 top-2 z-10 flex max-w-[90%] flex-wrap items-center justify-end gap-1.5 opacity-100 transition duration-200 sm:right-3 sm:top-3 sm:max-w-none sm:gap-2 sm:opacity-0 sm:group-hover/cover:opacity-100 sm:group-focus-within/cover:opacity-100">
                <label className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-lg bg-black/45 px-2 py-1 text-[11px] font-bold text-white backdrop-blur transition hover:bg-black/60 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs">
                  <LuCamera className="h-4 w-4" />
                  Add cover
                </label>
              </div>
            </div>

            <div className="relative -mt-12 px-3 pb-5 sm:-mt-16 sm:px-8 sm:pb-6">
              <div className="rounded-3xl border border-white/60 bg-white/92 p-5  backdrop-blur-xl sm:p-7">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex items-end gap-4">
                      <div className="group/avatar relative shrink-0">
                        <button
                          className="cursor-zoon-in rounded-full"
                          type="button"
                        >
                          <img
                            src="https://api.dicebear.com/9.x/avataaars/svg?seed=Hayam"
                            alt="Hayam Aladly"
                            className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-[#dbeafe]"
                          />
                        </button>
                        <button
                          className="absolute bottom-1 left-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#1877f2] opacity-100 shadow-sm ring-1 ring-slate-200 transition duration-200 hover:bg-slate-50 sm:opacity-0 sm:group-hover/avatar:opacity-100 sm:group-focus-within/avatar:opacity-100"
                          type="button"
                          title="View profile photo"
                          aria-label="View profile photo"
                        >
                          <LuExpand />
                        </button>
                        <label className="absolute bottom-1 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1877f2] text-white opacity-100 shadow-sm transition duration-200 hover:bg-[#166fe5] sm:opacity-0 sm:group-hover/avatar:opacity-100 sm:group-focus-within/avatar:opacity-100">
                          <LuCamera />
                          <input
                            className="hidden"
                            accept="image/*"
                            type="file"
                          />
                        </label>
                      </div>
                      <div className="min-w-0 pb-1">
                        <h2 className="truncate text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
                          Hayam Aladly
                        </h2>
                        <p className="mt-1 text-lg font-semibold text-slate-500 sm:text-xl">
                          @hayamaladly
                        </p>
                        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#d7e7ff] bg-[#eef6ff] px-3 py-1 text-xs font-bold text-[#0b57d0]">
                          <LuUsers className="h-3.5 w-3.5" />
                          Route Posts member
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid w-full grid-cols-3 gap-2 lg:w-130">
                    <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                        Followers
                      </p>
                      <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                        0
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                        Following
                      </p>
                      <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                        0
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                        Bookmarks
                      </p>
                      <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                        0
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_.7fr]">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-sm font-extrabold text-slate-800">
                      About
                    </h3>
                    <div className="mt-3 space-y-2 text-sm text-slate-600">
                      <p className="flex items-center gap-2">
                        <LuMail className="h-4 w-4 text-slate-500" />
                        hayam.abdalrady@gmail.com
                      </p>
                      <p className="flex items-center gap-2">
                        <LuUsers className="h-4 w-4 text-slate-500" />
                        Active on Route Posts
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    <div className="rounded-2xl border border-[#dbeafe] bg-[#f6faff] px-4 py-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#1f4f96]">
                        My Posts
                      </p>
                      <p className="mt-1 text-2xl font-black text-slate-900">
                        0
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#dbeafe] bg-[#f6faff] px-4 py-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#1f4f96]">
                        Saved Posts
                      </p>
                      <p className="mt-1 text-2xl font-black text-slate-900">
                        0
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 mb-4 shadow-sm">
              <div className="grid w-full grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1.5 sm:inline-flex sm:w-auto sm:gap-0">
                <button className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition bg-white text-[#1877f2] shadow-sm">
                  <LuFileText className="h-4 w-4" />
                  <span>My Posts</span>
                </button>

                <button className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition text-slate-600 hover:text-slate-900">
                  <LuBookmark className="h-4 w-4" />
                  <span>Saved</span>
                </button>
              </div>

              <span className="rounded-full bg-[#e7f3ff] px-3 py-1 text-xs font-bold text-[#1877f2]">
                0
              </span>
            </div>

            <div className="space-y-3">
              <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_6px_rgba(15,23,42,.05)] transition hover:shadow-sm">
                <div className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <img
                        src="https://api.dicebear.com/9.x/avataaars/svg?seed=Hayam"
                        alt="Hayam Aladly"
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-slate-900">
                          Hayam Aladly
                        </p>
                        <p className="truncate text-xs font-semibold text-slate-500">@hayamaladly</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="cursor-pointer rounded-md px-2 py-1 text-xs font-bold text-[#1877f2] transition hover:bg-[#e7f3ff]"
                    >
                      View details
                    </button>
                  </div>
                  <div className="pt-3">
                    <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-800">Hi🤗🌸</p>
                  </div>
                </div>

                <div className="border-y border-slate-200 bg-slate-950/95">
                  <button className="group relative flex w-full cursor-zoom-in items-center justify-center" type="button">
                    <img
                    src="https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=900&q=80"
                    alt="post"
                    className="max-h-140 w-auto max-w-full object-contain"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10"></span>
                  </button>
                </div>

                <div className="flex flex-col gap-2 border-t border-slate-200 px-4 py-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                    <span
                      className="inline-flex items-center gap-2 font-semibold"
                    >
                      <LuThumbsUp className="h-4 w-4 text-[#1877f2]" />
                      2 likes
                    </span>

                    <span
                      className="inline-flex items-center gap-2 font-semibold"
                    >
                      <LuRepeat2 className="h-4 w-4 text-[#1877f2]" />
                      <span>0 shares</span>
                    </span>

                    <span
                      className="inline-flex items-center gap-2 font-semibold"
                    >
                      <LuMessageCircle className="h-4 w-4 text-[#1877f2]" />
                      <span>10 comments</span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                    <LuClock className="h-3.5 w-3.5" />
                    <span>Dec 14, 10:56 AM</span>
                  </span>
                </div>
              </article>
            </div>

            <div className="space-y-3">
              <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
                You have not posted yet.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
