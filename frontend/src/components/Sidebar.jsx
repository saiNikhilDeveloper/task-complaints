import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useToast } from "../context/ToastContext";

// Icons
const icons = {
  dashboard: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  tasks: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  employees: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  managers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  create: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  ),
  submit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 11l5-5m0 0l5 5m-5-5v12" />
    </svg>
  ),
  reports: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  mytasks: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h8" />
    </svg>
  ),
  logout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  ),
};

const Sidebar = ({ isCollapsed, toggleSidebar, isMobileOpen, toggleMobileSidebar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const user = useSelector((state) => state.auth.user);
  const role = user?.role || "employee";

  const adminMenu = [
    { name: "Dashboard",  path: "/admin",      icon: icons.dashboard },
    { name: "All Tasks",  path: "/complaints", icon: icons.tasks },
    { name: "Managers",   path: "/managers",   icon: icons.managers },
    { name: "Employees",  path: "/employess",  icon: icons.employees },
    { name: "Reports",    path: "/reports",    icon: icons.reports },
  ];

  const managerMenu = [
    { name: "Dashboard",   path: "/manager",      icon: icons.dashboard },
    { name: "My Tasks",    path: "/manager",      icon: icons.mytasks },
    { name: "Create Task", path: "/create-task",  icon: icons.create },
    { name: "Reports",     path: "/reports",      icon: icons.reports },
  ];

  const employeeMenu = [
    { name: "Dashboard",       path: "/employee",        icon: icons.dashboard },
    { name: "My Tasks",        path: "/my-tasks",        icon: icons.mytasks },
    { name: "Submit Request",  path: "/raise-complaint", icon: icons.submit },
  ];

  const menuItems =
    role === "admin"   ? adminMenu :
    role === "manager" ? managerMenu :
    employeeMenu;

  const handleLogout = (e) => {
    e.preventDefault();
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login");
    if (isMobileOpen) toggleMobileSidebar();
  };

  const roleLabel = role === "admin" ? "Administrator" : role === "manager" ? "Team Manager" : "Team Employee";
  const roleColor =
    role === "admin"   ? "text-violet-400" :
    role === "manager" ? "text-cyan-400"   : "text-emerald-400";
  const avatarGrad =
    role === "admin"   ? "from-violet-600 to-purple-600" :
    role === "manager" ? "from-blue-600 to-cyan-600"     : "from-emerald-600 to-teal-600";

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={toggleMobileSidebar}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-20 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-16 bottom-0 left-0 z-30
          bg-slate-900 border-r border-slate-800/80
          flex flex-col
          transition-all duration-300 ease-in-out
          ${isCollapsed ? "w-20" : "w-64"}
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Navigation */}
        <div className="flex-1 py-5 overflow-y-auto px-3 space-y-1">

          {/* Role context */}
          {!isCollapsed && (
            <div className="px-3 mb-5">
              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Navigation</p>
              <p className={`text-[11px] font-semibold ${roleColor}`}>{roleLabel}</p>
            </div>
          )}

          {/* Section label */}
          {!isCollapsed && (
            <div className="px-3 pb-1">
              <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Main Menu</span>
            </div>
          )}

          <nav className="space-y-0.5">
            {menuItems.map((item) => (
              <NavLink
                key={item.path + item.name}
                to={item.path}
                onClick={() => isMobileOpen && toggleMobileSidebar()}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                    isActive
                      ? "bg-blue-600/15 text-blue-400 border border-blue-500/20"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                  }`
                }
                title={isCollapsed ? item.name : ""}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-blue-500 rounded-r-full" />
                    )}
                    <span className={`flex-shrink-0 ${isActive ? "text-blue-400" : ""}`}>
                      {item.icon}
                    </span>
                    <span
                      className={`transition-all duration-200 whitespace-nowrap ${
                        isCollapsed ? "lg:opacity-0 lg:w-0 lg:overflow-hidden" : "opacity-100"
                      }`}
                    >
                      {item.name}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-800/80">
          <div className={`flex flex-col gap-3 p-3 bg-slate-950/30 rounded-2xl border border-slate-800/50 ${isCollapsed ? "items-center" : ""}`}>

            {/* User info */}
            {!isCollapsed && (
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${avatarGrad} flex items-center justify-center text-white text-xs font-bold shadow-md`}>
                  {(user?.name || role).charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-bold truncate">{user?.name || "User"}</p>
                  <p className={`text-[10px] font-medium ${roleColor} capitalize`}>{roleLabel}</p>
                </div>
              </div>
            )}

            {/* Logout */}
            <button
              id="sidebar-logout-btn"
              onClick={handleLogout}
              className={`flex items-center justify-center gap-2 bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 hover:border-rose-500 text-rose-400 hover:text-white font-semibold text-xs py-2.5 rounded-xl transition-all w-full ${
                isCollapsed ? "px-2" : "px-4"
              }`}
              title="Logout"
            >
              {icons.logout}
              <span className={`${isCollapsed ? "lg:hidden" : "inline"} transition-all`}>
                Logout
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;