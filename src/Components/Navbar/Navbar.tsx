import { useContext, useEffect, useRef, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router";
import headerImg from "../../assets/route.jpg";
import {
  LuHouse,
  LuMessageCircle,
  LuUser,
  LuSettings,
  LuMenu,
} from "react-icons/lu";
import { AuthContext } from "../../Context/AuthContext";

export default function Navbar() {
  const { removeToken, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleLogout() {
    setMenuOpen(false);
    removeToken();
    navigate("/auth");
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-2 py-1.5 sm:gap-3 sm:px-3">
        <div className="flex items-center gap-3">
          <img
            className="h-9 w-9 rounded-xl object-cover"
            src={headerImg}
            alt="Route Posts"
          />
          <p className="hidden text-xl font-extrabold text-slate-900 sm:block">
            Route Posts
          </p>
        </div>

        <nav className="flex min-w-0 items-center gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50/90 px-1 py-1 sm:px-1.5">
          <NavLink
            to="/feed"
            className={({ isActive }) =>
              `relative flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-extrabold transition sm:gap-2 sm:px-3.5 ${
                isActive
                  ? "bg-white text-[#1f6fe5] shadow-xs"
                  : "text-slate-600 hover:bg-white/90 hover:text-slate-900"
              }`
            }
          >
            <LuHouse className="h-5 w-5 relative" />
            <span className="hidden sm:inline">Feed</span>
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `relative flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-extrabold transition sm:gap-2 sm:px-3.5 ${
                isActive
                  ? "bg-white text-[#1f6fe5] shadow-xs"
                  : "text-slate-600 hover:bg-white/90 hover:text-slate-900"
              }`
            }
          >
            <LuUser className="h-5 w-5" />
            <span className="hidden sm:inline">Profile</span>
          </NavLink>

          <NavLink
            to="/notifications"
            className={({ isActive }) =>
              `relative flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-extrabold transition sm:gap-2 sm:px-3.5 ${
                isActive
                  ? "bg-white text-[#1f6fe5] shadow-xs"
                  : "text-slate-600 hover:bg-white/90 hover:text-slate-900"
              }`
            }
          >
            <LuMessageCircle className="h-5.5 w-5.5" />

            <span className="hidden relative">
              <LuMessageCircle className="h-5.5 w-5.5" />
              <span className="inline-flex absolute -right-2 -top-2 min-w-4 items-center justify-center rounded-full bg-[#ef4444] px-1 text-[10px] font-black leading-4 text-white">
                14
              </span>
            </span>

            <span className="hidden sm:inline">Notifications</span>
          </NavLink>
        </nav>

        <div ref={dropdownRef} className="relative">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="cursor-pointer flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2 py-1.5 transition hover:bg-slate-100"
          >
            <img
              src={
                user?.photo ||
                "https://api.dicebear.com/9.x/avataaars/svg?seed=Hayam"
              }
              alt={user?.name || "User"}
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="hidden max-w-35 truncate text-sm font-semibold text-slate-800 md:block">
              {user?.name || "User"}
            </span>
            <LuMenu className="text-slate-500" />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 z-50 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
            >
              <Link
                to="/profile"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <LuUser className="h-4 w-4 text-slate-700" />
                <span>Profile</span>
              </Link>

              <Link
                to="/settings"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <LuSettings className="h-4 w-4 text-slate-700" />
                <span>Settings</span>
              </Link>

              <div className="my-1 border-t border-slate-200" />

              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
