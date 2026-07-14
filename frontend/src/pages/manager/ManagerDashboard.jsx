import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { useGetComplaintsQuery } from "../../services/managerApi";
import { Link } from "react-router-dom";
import { 
  FaSearch, FaClipboardList, FaSpinner, 
  FaCheckCircle, FaExclamationCircle, FaPlus, 
  FaSync, FaExclamationTriangle, FaHourglassHalf, FaChartLine
} from "react-icons/fa";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const getPriorityBadge = (p) => {
  const m = { Critical: "badge-critical", High: "badge-high", Medium: "badge-medium", Low: "badge-low" };
  return m[p] || "badge-low";
};

const getStatusBadge = (s) => {
  const m = {
    Pending: "status-pending", "In Progress": "status-inprogress",
    Completed: "status-completed", "On Hold": "status-onhold",
    Resolved: "status-resolved", Rejected: "status-rejected"
  };
  return m[s] || "status-pending";
};

const ManagerDashboard = () => {
  const { data: complaints = [], isLoading, refetch } = useGetComplaintsQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Force refetch on component mount to bypass RTK cache
  useEffect(() => {
    refetch();
  }, [refetch]);

  const totalAssigned = complaints.length;
  const pending = complaints.filter((c) => c.status === "Pending").length;
  const inProgress = complaints.filter((c) => c.status === "In Progress").length;
  const completed = complaints.filter((c) => c.status === "Completed" || c.status === "Resolved").length;
  const onHold = complaints.filter((c) => c.status === "On Hold" || c.status === "Rejected").length;

  const now = new Date();
  const overdue = complaints.filter(
    (c) => c.dueDate && new Date(c.dueDate) < now && c.status !== "Completed" && c.status !== "Resolved"
  ).length;

  const resolvedRate = totalAssigned > 0 ? Math.round((completed / totalAssigned) * 100) : 0;

  // Filter complaints
  const filteredTasks = complaints.filter((c) => {
    const matchesSearch =
      c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.employee?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.employee?.email?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    const matchesPriority = priorityFilter === "All" || c.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Pie chart data
  const pieData = [
    { name: "Pending", value: pending, color: "#f59e0b" },
    { name: "In Progress", value: inProgress, color: "#2563eb" },
    { name: "Completed", value: completed, color: "#22c55e" },
    { name: "On Hold", value: onHold, color: "#7c3aed" },
    { name: "Overdue", value: overdue, color: "#ef4444" },
  ].filter(d => d.value > 0);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center space-y-3">
            <FaSpinner className="w-10 h-10 animate-spin text-blue-600 mx-auto" />
            <p className="text-slate-500 font-medium">Loading Manager Workspace...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Manager Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Delegate tasks, track active progress, and monitor project performance KPIs.
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => refetch()}
              className="flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-650 dark:text-slate-350 font-semibold text-xs transition-colors shadow-sm bg-white dark:bg-slate-950 cursor-pointer"
            >
              <FaSync className="animate-spin-slow" />
              <span>Sync</span>
            </button>
            <Link
              to="/create-task"
              className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md shadow-blue-900/10 w-full sm:w-auto whitespace-nowrap cursor-pointer"
            >
              <FaPlus size={10} />
              <span>Create Task</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Assigned */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-5 rounded-2xl text-white shadow-sm flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">Assigned Tasks</p>
              <p className="text-3xl font-black mt-1">{totalAssigned}</p>
              <p className="text-xs opacity-75 mt-1 font-medium">{pending} pending assign</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-lg">📋</div>
          </div>

          {/* Productivity */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-2xl text-white shadow-sm flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">Task Progress</p>
              <p className="text-3xl font-black mt-1">{resolvedRate}%</p>
              <p className="text-xs opacity-75 mt-1 font-medium">{completed} completed tasks</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-lg">📈</div>
          </div>

          {/* In Progress */}
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-5 rounded-2xl text-white shadow-sm flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">In Progress</p>
              <p className="text-3xl font-black mt-1">{inProgress}</p>
              <p className="text-xs opacity-75 mt-1 font-medium">{onHold} tasks on hold</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-lg">⚙️</div>
          </div>

          {/* Overdue */}
          <div className="bg-gradient-to-br from-rose-500 to-red-600 p-5 rounded-2xl text-white shadow-sm flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">Overdue Tasks</p>
              <p className="text-3xl font-black mt-1">{overdue}</p>
              <p className="text-xs opacity-75 mt-1 font-medium">Critical action needed</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-lg">🚨</div>
          </div>
        </div>

        {/* Charts & Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Widget */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Status Breakdown</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">Department status distribution</p>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={2} dataKey="value">
                    {pieData.map((d, i) => (
                      <Cell key={i} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "11px" }} />
                  <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "10px" }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[160px] flex items-center justify-center text-slate-400 text-sm">
                No active tasks to display
              </div>
            )}
          </div>

          {/* Quick Metrics */}
          <div className="glass-card p-6 lg:col-span-2 space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Team Progress Meter</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-2">Detailed view of task status distributions</p>
            </div>
            <div className="space-y-3">
              {/* Progress 1 */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-505">Completed ({completed})</span>
                  <span className="text-slate-805 dark:text-slate-205">{totalAssigned > 0 ? Math.round((completed / totalAssigned) * 100) : 0}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${totalAssigned > 0 ? (completed / totalAssigned) * 100 : 0}%` }} />
                </div>
              </div>

              {/* Progress 2 */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-505">In Progress ({inProgress})</span>
                  <span className="text-slate-805 dark:text-slate-205">{totalAssigned > 0 ? Math.round((inProgress / totalAssigned) * 100) : 0}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: `${totalAssigned > 0 ? (inProgress / totalAssigned) * 100 : 0}%` }} />
                </div>
              </div>

              {/* Progress 3 */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-505">Pending & Awaiting Review ({pending})</span>
                  <span className="text-slate-805 dark:text-slate-205">{totalAssigned > 0 ? Math.round((pending / totalAssigned) * 100) : 0}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: `${totalAssigned > 0 ? (pending / totalAssigned) * 100 : 0}%` }} />
                </div>
              </div>
            </div>
            <div className="text-[10px] text-slate-400 dark:text-slate-500 text-right mt-2">
              Total active tasks under management: {totalAssigned}
            </div>
          </div>
        </div>

        {/* Filtering Options */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
              <FaSearch size={12} />
            </span>
            <input
              type="text"
              placeholder="Search by title, description, employee..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 rounded-xl pl-10 pr-4 py-2 text-xs transition-all outline-none animate-fade-in"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-355 bg-white dark:bg-slate-950 outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-355 bg-white dark:bg-slate-955 outline-none cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <div className="text-[10px] text-slate-455 font-semibold whitespace-nowrap">
              {filteredTasks.length} matches
            </div>
          </div>
        </div>

        {/* Task Queue Table */}
        <div className="bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            {filteredTasks.length === 0 ? (
              <div className="p-16 text-center text-slate-400 space-y-3">
                <FaClipboardList size={32} className="mx-auto text-slate-300 dark:text-slate-700" />
                <p className="font-bold text-sm text-slate-700 dark:text-slate-300">No tasks found</p>
                <p className="text-xs">Any assigned task will show up in this workspace backlog.</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Assignee</th>
                    <th>Task Name</th>
                    <th>Priority</th>
                    <th>Progress</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-650 dark:text-slate-400">
                  {filteredTasks.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-slate-950 dark:text-white text-xs">{item.employee?.name || "Unassigned"}</div>
                        <div className="text-[10px] text-slate-400">{item.employee?.email}</div>
                      </td>
                      <td className="p-4 font-semibold text-slate-805 dark:text-slate-205 max-w-[200px] truncate" title={item.title}>
                        {item.title}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${getPriorityBadge(item.priority)}`}>
                          {item.priority || "Medium"}
                        </span>
                      </td>
                      <td className="p-4 w-32">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${item.progress || 0}%` }} />
                        </div>
                        <span className="text-[10px] text-slate-400 mt-1 block font-semibold">{item.progress || 0}%</span>
                      </td>
                      <td className="p-4 text-xs font-semibold">
                        {item.dueDate ? (
                          <span className={new Date(item.dueDate) < now && item.status !== "Completed" && item.status !== "Resolved" ? "text-rose-500 font-bold" : "text-slate-605 dark:text-slate-350"}>
                            {new Date(item.dueDate).toLocaleDateString()}
                          </span>
                        ) : "N/A"}
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${getStatusBadge(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <Link
                          to={`/reply/${item._id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/10 hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-bold rounded-xl transition-all border border-blue-200/40 text-xs"
                        >
                          <span>Manage</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ManagerDashboard;