import React, { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  FaBell,
  FaBars,
  FaTimes,
  FaSearch,
  FaMoon,
  FaSun,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaBolt
} from "react-icons/fa";

const Navbar = ({ isCollapsed, toggleSidebar, isMobileOpen, toggleMobileSidebar, darkMode, toggleDarkMode }) => {
  const user = useSelector((state) => state.auth.user);
  const role = user?.role || "employee";
  const name = user?.name || "User";

  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit"
  });
  const formattedDate = currentTime.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  });

  const mockNotifications = [
    {
      id: 1,
      icon: <FaBolt className="text-amber-500" />,
      title: "New Task Assigned",
      desc: "You have been assigned a High priority task: 'API Integration Sprint'.",
      time: "2 mins ago",
      read: false,
    },
    {
      id: 2,
      icon: <FaCheckCircle className="text-emerald-500" />,
      title: "Task Completed",
      desc: "Employee John Doe marked 'UI Redesign' as Completed.",
      time: "1 hour ago",
      read: false,
    },
    {
      id: 3,
      icon: <FaExclamationTriangle className="text-rose-500" />,
      title: "Task Overdue",
      desc: "'Database Migration' is 2 days overdue. Immediate action required.",
      time: "3 hours ago",
      read: true,
    },
    {
      id: 4,
      icon: <FaInfoCircle className="text-blue-500" />,
      title: "New Team Member",
      desc: "Sarah Williams has been added to the Engineering team.",
      time: "Yesterday",
      read: true,
    },
  ];

  const unreadCount = mockNotifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const roleColor = role === "admin"
    ? "from-violet-600 to-purple-600"
    : role === "manager"
    ? "from-blue-600 to-cyan-600"
    : "from-emerald-600 to-teal-600";

  return (
    <nav className="fixed top-0 inset-x-0 h-16 bg-slate-900/95 border-b border-slate-800/80 backdrop-blur-xl flex items-center justify-between px-4 md:px-6 z-40 transition-all duration-300">

      {/* Left: Brand + Toggles */}
      <div className="flex items-center gap-3">
        {/* Mobile toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={toggleMobileSidebar}
          className="lg:hidden text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors"
          aria-label="Toggle mobile menu"
        >
          {isMobileOpen ? <FaTimes size={17} /> : <FaBars size={17} />}
        </button>

        {/* Desktop sidebar collapse */}
        <button
          id="sidebar-toggle"
          onClick={toggleSidebar}
          className="hidden lg:flex text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors"
          aria-label="Toggle sidebar"
        >
          <FaBars size={17} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-4.5 h-4.5 text-white" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-white font-bold text-sm tracking-tight">TaskFlow</span>
            <span className="text-[10px] text-slate-500 font-medium hidden sm:block">Task Management</span>
          </div>
        </div>

        {/* Search bar — desktop only */}
        <div className="relative hidden md:flex items-center ml-4">
          <FaSearch className="absolute left-3 text-slate-500" size={12} />
          <input
            id="global-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks, employees..."
            className="bg-slate-800/70 border border-slate-700/60 text-slate-300 placeholder-slate-500 rounded-xl pl-9 pr-4 py-1.5 text-xs w-56 focus:outline-none focus:border-blue-500/60 focus:bg-slate-800 transition-all"
          />
        </div>
      </div>

      {/* Right: Date/Time, Dark Mode, Notifications, Profile */}
      <div className="flex items-center gap-2 md:gap-3">

        {/* Date & Time */}
        <div className="hidden lg:flex flex-col items-end text-right mr-1">
          <span className="text-white text-xs font-semibold">{formattedTime}</span>
          <span className="text-slate-500 text-[10px] font-medium">{formattedDate}</span>
        </div>

        {/* Dark/Light Mode toggle */}
        <button
          id="dark-mode-toggle"
          onClick={toggleDarkMode}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="w-9 h-9 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all"
        >
          {darkMode ? <FaSun size={14} /> : <FaMoon size={14} />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="notifications-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-9 h-9 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all"
            title="Notifications"
          >
            <FaBell size={14} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-slate-900 text-[9px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl overflow-hidden z-50 animate-slide-in">
              <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold text-sm">Notifications</h4>
                  <p className="text-slate-500 text-[10px] mt-0.5">{unreadCount} unread</p>
                </div>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                >
                  Mark all read
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto">
                {mockNotifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-3 border-b border-slate-800/60 transition-colors hover:bg-slate-800/40 cursor-pointer ${!notif.read ? "bg-blue-950/20" : ""}`}
                  >
                    <div className="flex gap-3">
                      <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 text-sm mt-0.5">
                        {notif.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-1 mb-0.5">
                          <span className="font-semibold text-[11px] text-slate-200 leading-tight">{notif.title}</span>
                          <span className="text-[9px] text-slate-600 whitespace-nowrap">{notif.time}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed">{notif.desc}</p>
                      </div>
                      {!notif.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 text-center">
                <span className="text-[11px] text-slate-500 hover:text-blue-400 cursor-pointer transition-colors font-medium">
                  View all notifications →
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Profile chip */}
        <div className="flex items-center gap-2.5 pl-2.5 border-l border-slate-800">
          <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${roleColor} flex items-center justify-center text-white text-xs font-bold shadow-md`}>
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:flex flex-col text-left leading-tight">
            <span className="text-white font-semibold text-xs truncate max-w-[90px]">{name}</span>
            <span className="text-[10px] text-slate-500 capitalize">{role}</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;