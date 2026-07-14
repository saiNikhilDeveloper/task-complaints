import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import {
  useGetEmployeesQuery,
  useGetManagersQuery,
  useGetComplaintsQuery,
  useAssignManagerMutation
} from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line
} from "recharts";
import { FaSpinner } from "react-icons/fa";

// ── Helpers ──────────────────────────────────────────────────────────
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

// ── Monthly chart mock data (since we don't have date-grouped API) ──
const monthlyData = [
  { month: "Feb", tasks: 12, completed: 8 },
  { month: "Mar", tasks: 18, completed: 14 },
  { month: "Apr", tasks: 24, completed: 19 },
  { month: "May", tasks: 20, completed: 16 },
  { month: "Jun", tasks: 28, completed: 22 },
  { month: "Jul", tasks: 15, completed: 11 },
];

const weeklyData = [
  { day: "Mon", tasks: 5, completed: 3 },
  { day: "Tue", tasks: 8, completed: 6 },
  { day: "Wed", tasks: 4, completed: 4 },
  { day: "Thu", tasks: 10, completed: 7 },
  { day: "Fri", tasks: 7, completed: 5 },
  { day: "Sat", tasks: 2, completed: 2 },
  { day: "Sun", tasks: 1, completed: 1 },
];

const CHART_COLORS = ["#f59e0b", "#2563eb", "#22c55e", "#a855f7", "#ef4444"];

// ── Stat Card ─────────────────────────────────────────────────────────
const StatCard = ({ label, value, sub, gradient, icon }) => (
  <div className={`stat-card ${gradient} shadow-lg text-white animate-count-up`}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest mb-1.5">{label}</p>
        <h3 className="text-3xl font-black">{value}</h3>
        {sub && <p className="text-[10px] opacity-70 mt-2 font-semibold">{sub}</p>}
      </div>
      <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-lg flex-shrink-0">
        {icon}
      </div>
    </div>
    <div className="absolute bottom-0 right-0 w-20 h-20 rounded-full bg-white/5 -mr-5 -mb-5" />
  </div>
);

// ── Main Component ────────────────────────────────────────────────────
const AdminDashboard = () => {
  const toast = useToast();
  const { data: employees = [], isLoading: loadingEmp } = useGetEmployeesQuery();
  const { data: managers = [], isLoading: loadingMan } = useGetManagersQuery();
  const { data: tasks = [], isLoading: loadingTask, refetch } = useGetComplaintsQuery();
  const [assignManager, { isLoading: isAssigning }] = useAssignManagerMutation();

  const [selectedTask, setSelectedTask] = useState(null);
  const [managerToAssign, setManagerToAssign] = useState("");

  // Force refetch on component mount to bypass RTK cache
  useEffect(() => {
    refetch();
  }, [refetch]);

  const isLoading = loadingEmp || loadingMan || loadingTask;

  // Stats
  const totalEmployees  = employees.length;
  const totalManagers   = managers.length;
  const totalTasks      = tasks.length;
  const completedTasks  = tasks.filter(t => t.status === "Completed" || t.status === "Resolved").length;
  const pendingTasks    = tasks.filter(t => t.status === "Pending").length;
  const inProgressTasks = tasks.filter(t => t.status === "In Progress").length;
  const onHoldTasks     = tasks.filter(t => t.status === "On Hold" || t.status === "Rejected").length;
  const now = new Date();
  const overdueTasks    = tasks.filter(t => t.dueDate && new Date(t.dueDate) < now && t.status !== "Completed" && t.status !== "Resolved").length;
  const productivity    = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Pie chart data
  const pieData = [
    { name: "Pending",     value: pendingTasks    },
    { name: "In Progress", value: inProgressTasks },
    { name: "Completed",   value: completedTasks  },
    { name: "On Hold",     value: onHoldTasks     },
    { name: "Overdue",     value: overdueTasks     },
  ].filter(d => d.value > 0);

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!managerToAssign) { toast.error("Please select a manager"); return; }
    try {
      await assignManager({ id: selectedTask._id, managerId: managerToAssign }).unwrap();
      toast.success("Manager assigned successfully!");
      setSelectedTask(null);
      setManagerToAssign("");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to assign manager");
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center space-y-4">
            <FaSpinner className="w-10 h-10 animate-spin text-blue-600 mx-auto" />
            <p className="text-slate-500 font-semibold">Loading Dashboard Analytics...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Admin Console</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Real-time company analytics, team allocation, and task oversight.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Updates
            </span>
            <button
              onClick={() => refetch()}
              className="px-4 py-1.5 bg-white dark:bg-slate-955 border border-slate-200 dark:border-slate-800 hover:bg-slate-55 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold text-xs rounded-xl transition-colors shadow-sm cursor-pointer"
            >
              Refresh
            </button>
          </div>
        </div>

        {/* ── 4 Primary KPI Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Employees"  value={totalEmployees}  sub="Active team members"      gradient="bg-gradient-to-br from-blue-600 to-blue-800"    icon="👥" />
          <StatCard label="Total Managers"   value={totalManagers}   sub="Team leads"               gradient="bg-gradient-to-br from-violet-600 to-purple-800" icon="🧑‍💼" />
          <StatCard label="Total Tasks"      value={totalTasks}      sub={`${pendingTasks} pending`}gradient="bg-gradient-to-br from-amber-500 to-orange-700"  icon="📋" />
          <StatCard label="Productivity"     value={`${productivity}%`} sub="Completion rate"       gradient="bg-gradient-to-br from-emerald-500 to-teal-700"  icon="📈" />
        </div>

        {/* ── 4 Secondary KPI Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Completed",  value: completedTasks,  color: "bg-emerald-50 border-emerald-200 text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500", icon: "✅" },
            { label: "In Progress",value: inProgressTasks, color: "bg-blue-50 border-blue-200 text-blue-600 dark:text-blue-400",          dot: "bg-blue-500",    icon: "⚙️" },
            { label: "Pending",    value: pendingTasks,    color: "bg-amber-50 border-amber-200 text-amber-600 dark:text-amber-400",       dot: "bg-amber-500",   icon: "⏳" },
            { label: "Overdue",    value: overdueTasks,    color: "bg-rose-50 border-rose-200 text-rose-600 dark:text-rose-455",          dot: "bg-rose-500",    icon: "🚨" },
          ].map(card => (
            <div key={card.label} className="glass-card p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{card.icon}</span>
                <span className={`w-2 h-2 rounded-full ${card.dot}`} />
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{card.value}</p>
              <p className={`text-xs font-bold mt-1 ${card.color.split(" ")[2]}`}>{card.label}</p>
            </div>
          ))}
        </div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Pie Chart */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Task Status Distribution</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">Current breakdown by status</p>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "11px" }} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "10px" }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[200px] flex items-center justify-center text-slate-455 text-sm">
                No task data yet
              </div>
            )}
            {/* Productivity Ring */}
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-505 dark:text-slate-400 font-medium">Productivity</span>
              <span className="text-xl font-black text-blue-600 dark:text-blue-400">{productivity}%</span>
            </div>
          </div>

          {/* Monthly Bar Chart */}
          <div className="glass-card p-6 lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Monthly Task Completion</h3>
            <p className="text-xs text-slate-400 dark:text-slate-505 mb-4">Tasks created vs completed per month</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyData} barCategoryGap="30%" barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "11px" }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "10px" }} />
                <Bar dataKey="tasks"     name="Total Tasks" fill="#2563eb" radius={[4,4,0,0]} />
                <Bar dataKey="completed" name="Completed"   fill="#22c55e" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Weekly Performance Line Chart ── */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Weekly Performance Trend</h3>
          <p className="text-xs text-slate-400 dark:text-slate-505 mb-4">Daily task activity for the current week</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "11px" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "10px" }} />
              <Line type="monotone" dataKey="tasks"     name="Tasks Created" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4, fill: "#2563eb" }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="completed" name="Completed"     stroke="#22c55e" strokeWidth={2.5} dot={{ r: 4, fill: "#22c55e" }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ── Tasks Table with Assignment ── */}
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">All Tasks — Manager Assignment</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Assign managers to tasks and monitor progress</p>
            </div>
            <button
              onClick={() => refetch()}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Refresh Table
            </button>
          </div>

          <div className="overflow-x-auto">
            {tasks.length === 0 ? (
              <div className="p-16 text-center">
                <div className="text-4xl mb-3">📭</div>
                <p className="font-bold text-slate-700 text-sm">No tasks registered yet</p>
                <p className="text-xs text-slate-400 mt-1">Tasks will appear here once managers create them.</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Task Name</th>
                    <th>Priority</th>
                    <th>Assigned Manager</th>
                    <th>Status</th>
                    <th>Progress</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task._id}>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                            {(task.employee?.name || "?").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white text-xs">{task.employee?.name || "Unknown"}</div>
                            <div className="text-[10px] text-slate-400">{task.employee?.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="font-semibold text-slate-800 dark:text-slate-205 max-w-[180px]">
                        <p className="truncate">{task.title}</p>
                        {task.dueDate && (
                          <p className={`text-[10px] mt-0.5 ${new Date(task.dueDate) < now ? "text-rose-500 font-bold" : "text-slate-400"}`}>
                            Due: {new Date(task.dueDate).toLocaleDateString()}
                          </p>
                        )}
                      </td>
                      <td>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getPriorityBadge(task.priority || "Medium")}`}>
                          {task.priority || "Medium"}
                        </span>
                      </td>
                      <td>
                        {task.manager ? (
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            <span className="font-semibold text-slate-800 dark:text-slate-205 text-xs">{task.manager.name}</span>
                          </div>
                        ) : (
                          <span className="text-amber-600 font-bold text-[10px] bg-amber-50 dark:bg-amber-900/10 border border-amber-200 px-2 py-0.5 rounded-full">
                            Unassigned
                          </span>
                        )}
                      </td>
                      <td>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getStatusBadge(task.status)}`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="w-32">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${task.progress || 0}%` }} />
                        </div>
                        <span className="text-[10px] text-slate-400 mt-0.5 block">{task.progress || 0}%</span>
                      </td>
                      <td className="text-center">
                        <button
                          onClick={() => setSelectedTask(task)}
                          className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/15 hover:bg-blue-100 dark:hover:bg-blue-900/25 text-blue-700 dark:text-blue-400 font-bold text-xs rounded-xl transition-colors border border-blue-200/50 cursor-pointer"
                        >
                          {task.manager ? "Reassign" : "Assign"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* ── Upcoming Deadlines ── */}
        {tasks.filter(t => t.dueDate).length > 0 && (
          <div className="glass-card p-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Upcoming Deadlines</h3>
            <div className="space-y-3">
              {tasks
                .filter(t => t.dueDate && t.status !== "Completed" && t.status !== "Resolved")
                .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                .slice(0, 5)
                .map(task => {
                  const due = new Date(task.dueDate);
                  const isOverdue = due < now;
                  const daysLeft = Math.ceil((due - now) / (1000 * 60 * 60 * 24));
                  return (
                    <div key={task._id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isOverdue ? "bg-rose-500" : daysLeft <= 2 ? "bg-amber-500" : "bg-emerald-500"}`} />
                        <div>
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{task.title}</p>
                          <p className="text-[10px] text-slate-400">{task.employee?.name || "Unassigned"}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-xs font-bold ${isOverdue ? "text-rose-600" : daysLeft <= 2 ? "text-amber-600" : "text-emerald-600"}`}>
                          {isOverdue ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? "Due today" : `${daysLeft}d left`}
                        </p>
                        <p className="text-[10px] text-slate-455">{due.toLocaleDateString()}</p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>

      {/* ── Assign Manager Modal ── */}
      {selectedTask && (
        <div className="modal-overlay" onClick={() => setSelectedTask(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="p-5 bg-slate-900 flex justify-between items-center text-white">
              <div>
                <h3 className="font-bold text-sm">Assign Task Manager</h3>
                <p className="text-slate-400 text-[11px] mt-0.5">Select a manager to oversee this task</p>
              </div>
              <button onClick={() => setSelectedTask(null)} className="text-slate-400 hover:text-white transition-colors text-lg">✕</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-slate-50 dark:bg-slate-955 border border-slate-202 dark:border-slate-800 p-3 rounded-xl">
                <p className="text-xs font-bold text-slate-800 dark:text-white">{selectedTask.title}</p>
                <p className="text-[11px] text-slate-400 mt-1">Assigned to: {selectedTask.employee?.name || "Unknown"}</p>
              </div>
              <form onSubmit={handleAssign} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Select Manager</label>
                  <select
                    value={managerToAssign}
                    onChange={(e) => setManagerToAssign(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 outline-none"
                  >
                    <option value="">Choose a Manager...</option>
                    {managers.map(m => (
                      <option key={m._id} value={m._id}>{m.name} — {m.email}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setSelectedTask(null)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-800 text-slate-505 dark:text-slate-400 font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={isAssigning} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5">
                    {isAssigning ? (
                      <><span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...</>
                    ) : "Confirm Assignment"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AdminDashboard;