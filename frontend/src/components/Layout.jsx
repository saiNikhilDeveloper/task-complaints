import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem("sidebar-collapsed") === "true";
  });

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("dark-mode") === "true";
  });

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("sidebar-collapsed", next);
      return next;
    });
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen((prev) => !prev);
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("dark-mode", next);
      return next;
    });
  };

  // Apply dark mode class to html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Track viewport width reactively
  useEffect(() => {
    const handleResize = () => {
      const large = window.innerWidth >= 1024;
      setIsLargeScreen(large);
      if (large) setIsMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // On large screen: shift content by sidebar width. On small screens: no shift (sidebar is overlay).
  const contentMarginLeft = isLargeScreen
    ? isCollapsed ? "80px" : "256px"
    : "0px";

  return (
    <div
      className="min-h-screen font-sans transition-colors duration-300"
      style={{
        backgroundColor: darkMode ? "#0f172a" : "#f8fafc",
        color: darkMode ? "#f1f5f9" : "#1e293b",
      }}
    >
      {/* Fixed top navbar */}
      <Navbar
        isCollapsed={isCollapsed}
        toggleSidebar={toggleSidebar}
        isMobileOpen={isMobileOpen}
        toggleMobileSidebar={toggleMobileSidebar}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Fixed left sidebar */}
      <Sidebar
        isCollapsed={isCollapsed}
        toggleSidebar={toggleSidebar}
        isMobileOpen={isMobileOpen}
        toggleMobileSidebar={toggleMobileSidebar}
      />

      {/* Scrollable main content — shifts right to avoid sidebar on desktop */}
      <main
        className="transition-all duration-300"
        style={{
          marginTop: "64px",        /* height of fixed navbar */
          marginLeft: contentMarginLeft,
          minHeight: "calc(100vh - 64px)",
          padding: "2rem",
        }}
      >
        <div
          className="animate-fade-in"
          style={{ maxWidth: "1280px", margin: "0 auto" }}
        >
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;