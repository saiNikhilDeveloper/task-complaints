import React, { useEffect } from "react";
import Layout from "../../components/Layout";
import { useSelector } from "react-redux";
import { useGetMyComplaintsQuery } from "../../services/complaintApi";
import { Link } from "react-router-dom";
import {
  FaSpinner, FaPlus, FaCheckCircle, FaHourglassHalf,
  FaTimesCircle, FaUser, FaEnvelope, FaPhone, FaCalendarAlt,
  FaClipboardList, FaHourglass, FaSync, FaExclamationTriangle, FaListAlt
} from "react-icons/fa";

const getStatusBadge = (s) => {
  const m = {
    Pending: "status-pending", "In Progress": "status-inprogress",
    Completed: "status-completed", "On Hold": "status-onhold",
    Resolved: "status-resolved", Rejected: "status-rejected"
  };
  return m[s] || "status-pending";
};

const EmployeeDashboard = () => {
  const user = useSelector((state) => state.auth.user);
  const { data: complaints = [], isLoading, refetch } = useGetMyComplaintsQuery();

  // Force refetch on component mount to bypass RTK cache
  useEffect(() => {
    refetch();
  }, [refetch]);

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === "Pending").length;
  const inProgress = complaints.filter((c) => c.status === "In Progress").length;
  const completed = complaints.filter((c) => c.status === "Completed" || c.status === "Resolved").length;
  const onHold = complaints.filter((c) => c.status === "On Hold" || c.status === "Rejected").length;

  const productivity = total > 0 ? Math.round((completed / total) * 100) : 0;

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center space-y-3">
            <FaSpinner className="w-10 h-10 animate-spin text-blue-600 mx-auto" />
            <p className="text-slate-500 font-medium">Loading Employee Workspace...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-lg shadow-slate-950/20">
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 rounded-full bg-blue-600/20 blur-[60px] pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Welcome back, {user?.name || "Employee"}!
              </h1>
              <p className="text-slate-400 text-xs md:text-sm max-w-xl leading-relaxed">
                Review assigned deliverables, coordinate task milestones, upload updates, and monitor project timelines in real-time.
              </p>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                onClick={() => refetch()}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-all shadow-md w-full md:w-auto cursor-pointer"
              >
                <FaSync className="animate-spin-slow" />
                <span>Sync</span>
              </button>
              <Link
                to="/raise-complaint"
                className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md shadow-blue-950/45 w-full md:w-auto whitespace-nowrap cursor-pointer"
              >
                <FaPlus size={10} />
                <span>Submit Task Request</span>
              </Link>
            </div>
          </div>
        </div>

        {/* KPIs Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Tasks */}
          <div className="glass-card p-5 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">My Total Tasks</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{total}</p>
              <p className="text-xs text-slate-500 mt-1 font-semibold">{productivity}% completion rate</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg">📋</div>
          </div>

          {/* Pending */}
          <div className="glass-card p-5 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Awaiting Manager</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{pending}</p>
              <p className="text-xs text-amber-600 dark:text-amber-450 mt-1 font-bold">Action Pending</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/10 text-amber-600 flex items-center justify-center text-lg">⏳</div>
          </div>

          {/* In Progress */}
          <div className="glass-card p-5 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">In Progress</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{inProgress}</p>
              <p className="text-xs text-blue-600 dark:text-blue-450 mt-1 font-bold">Active Milestones</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/10 text-blue-600 flex items-center justify-center text-lg">⚙️</div>
          </div>

          {/* Completed */}
          <div className="glass-card p-5 border border-slate-200 dark:border-slate-805 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Completed Tasks</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{completed}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-450 mt-1 font-bold">Archived Completed</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 flex items-center justify-center text-lg">✅</div>
          </div>
        </div>

        {/* Content Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Credentials & Details</h4>
              <p className="text-xs text-slate-400 dark:text-slate-505 mt-0.5">Verified Corporate Identity card</p>
            </div>

            <div className="space-y-4 py-6 border-b border-slate-100 dark:border-slate-800">
              {/* Row Name */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-202 dark:border-slate-850 flex items-center justify-center text-slate-500">
                  <FaUser size={12} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-455 font-bold uppercase">Name</p>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{user?.name || "N/A"}</p>
                </div>
              </div>

              {/* Row Email */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-202 dark:border-slate-855 flex items-center justify-center text-slate-500">
                  <FaEnvelope size={12} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-455 font-bold uppercase">Email</p>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5 truncate max-w-[170px]">{user?.email || "N/A"}</p>
                </div>
              </div>

              {/* Row Mobile */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-202 dark:border-slate-855 flex items-center justify-center text-slate-500">
                  <FaPhone size={12} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-455 font-bold uppercase">Mobile</p>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{user?.mobile || "N/A"}</p>
                </div>
              </div>

              {/* Row Gender/DOB */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-955 border border-slate-202 dark:border-slate-855 flex items-center justify-center text-slate-500">
                  <FaCalendarAlt size={12} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-455 font-bold uppercase">Gender / DOB</p>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                    {user?.gender || "N/A"} / {user?.dob ? new Date(user.dob).toLocaleDateString() : "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 font-medium pt-3 flex justify-between items-center">
              <span>Account Status: Active</span>
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white dark:border-slate-900 shadow-sm animate-pulse" />
            </div>
          </div>

          {/* Timeline of tasks */}
          <div className="glass-card p-6 lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Recent Task Updates</h4>
            <div className="space-y-6 pt-2">
              {complaints.length === 0 ? (
                <div className="p-12 text-center text-slate-400">
                  <p className="font-semibold text-sm">No tasks assigned to your queue</p>
                  <p className="text-xs mt-1">Updates will display here once managers assign tasks or you raise suggestions.</p>
                </div>
              ) : (
                complaints.slice(0, 3).map((item) => (
                  <div key={item._id} className="relative flex gap-4 pl-3 group">
                    <div className="absolute left-3 top-2 bottom-[-24px] w-0.5 bg-slate-100 dark:bg-slate-800 group-last:bg-transparent" />
                    
                    <div className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center -ml-3 text-[10px] font-bold bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                      📝
                    </div>

                    <div className="space-y-1 pb-4 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{item.title}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${getStatusBadge(item.status)}`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 dark:text-slate-500 line-clamp-1">{item.description}</p>
                      
                      {item.managerReply && (
                        <div className="text-[11px] text-slate-705 dark:text-slate-350 bg-slate-50 dark:bg-slate-950 p-2 rounded-lg border border-slate-150 dark:border-slate-850 mt-1 max-w-sm">
                          <span className="font-semibold">Manager update:</span> "{item.managerReply}"
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EmployeeDashboard;