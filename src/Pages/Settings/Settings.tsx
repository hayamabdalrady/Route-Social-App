import { LuKeyRound } from "react-icons/lu";

export default function Settings() {
  //     useEffect(() => {
  //     document.title = "Change Password | Route Posts";

  //     return () => {
  //       document.title = "Route Posts";
  //     };
  //   }, []);
  return (
    <div className="min-h-screen bg-[#f0f2f5] px-3 py-3.5 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f3ff] text-[#1877f2]">
              <LuKeyRound className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Change Password
              </h1>
              <p className="text-sm text-slate-500">
                Keep your account secure by using a strong password.
              </p>
            </div>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block mb-1.5 block text-sm font-bold text-slate-700">
                Current password
              </label>
              <input
                id="currentPassword"
                type="password"
                placeholder="Enter current password"
                className="w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition border-slate-200 focus:border-[#1877f2] focus:bg-white"
              />
            </div>

            <div>
              <label className="block mb-1.5 block text-sm font-bold text-slate-700">
                New password
              </label>
              <input
                id="newPassword"
                type="password"
                placeholder="Enter new password"
                className="w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition border-slate-200 focus:border-[#1877f2] focus:bg-white"
              />
              <span className="mt-1 block text-xs text-slate-500">
                At least 8 characters with uppercase, lowercase, number, and
                special character.
              </span>
            </div>

            <div>
              <label className="block mb-1.5 block text-sm font-bold text-slate-700">
                Confirm new password
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Re-enter new password"
                className="w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition border-slate-200 focus:border-[#1877f2] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#1877f2] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Update password
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
