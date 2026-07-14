import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { useGetComplaintsQuery, useGetManagersQuery, useAssignManagerMutation } from "../services/adminApi";
import { useToast } from "../context/ToastContext";
import { FaSearch, FaSpinner, FaFilter, FaFolderOpen, FaUserTie, FaSync, FaExclamationTriangle } from "react-icons/fa";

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

const Tasks = () => {
  const toast = useToast();
  const { data: complaints = [], isLoading, refetch } = useGetComplaintsQuery();
  const { data: managers = [] } = useGetManagersQuery();
  const [assignManager, { isLoading: isAssigning }] = useAssignManagerMutation();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedTask, setSelectedTask] = useState(null);
  const [managerToAssign, setManagerToAssign] = useState("");

  // Force refetch on component mount to bypass RTK cache
  useEffect(() => {
    refetch();
  }, [refetch]);

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!managerToAssign) {
      toast.error("Please select a manager to assign");
      return;
    }

    try {
      await assignManager({
        id: selectedTask._id,
        managerId: managerToAssign,
      }).unwrap();

      toast.success("Manager assigned successfully!");
      setSelectedTask(null);
      setManagerToAssign("");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to assign manager");
    }
  };

  const now = new Date();

  // Filter tasks based on search query, status, and priority filters
  const filteredTasks = complaints.filter((item) => {
    const matchesSearch =
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.employee?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.employee?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.manager?.name?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Pending" && (item.status === "Pending" || !item.manager)) ||
      item.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || item.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Tasks Repository</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Cross-examine operational deliverables, track progress status, and audit assigned managers.</p>
          </div>
          <button
            onClick={() => refetch()}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-slate-955 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors shadow-sm cursor-pointer"
          >
            <FaSync className="animate-spin-slow text-[10px]" />
            <span>Sync Backlog</span>
          </button>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <FaSearch size={13} />
            </span>
            <input
              type="text"
              placeholder="Search by title, employee, or manager..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-202 dark:border-slate-805 rounded-xl py-2.5 pl-9 pr-4 text-xs placeholder-slate-405 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <span className="text-slate-400"><FaFilter size={11} /></span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-slate-202 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-303 bg-white dark:bg-slate-950 outline-none cursor-pointer"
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
              className="border border-slate-202 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-335 bg-white dark:bg-slate-955 outline-none cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <div className="text-[11px] text-slate-400 font-semibold whitespace-nowrap">
              {filteredTasks.length} matched
            </div>
          </div>
        </div>

        {/* Table Listing */}
        <div className="bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-805 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="p-12 text-center text-slate-500 space-y-3">
                <FaSpinner className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
                <p className="font-semibold text-xs">Loading Tasks Repository...</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="p-12 text-center text-slate-400 space-y-2">
                <FaFolderOpen size={24} className="mx-auto text-slate-300 dark:text-slate-700" />
                <p className="font-semibold text-sm text-slate-705 dark:text-slate-300">No tasks found</p>
                <p className="text-xs">Adjust your search parameters or check filter criteria.</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Employee / Assignee</th>
                    <th>Task Details</th>
                    <th>Priority</th>
                    <th>Progress</th>
                    <th>Assigned Manager</th>
                    <th>Status</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-650 dark:text-slate-400">
                  {filteredTasks.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-slate-900 dark:text-white text-xs">{item.employee?.name || "Unknown"}</div>
                        <div className="text-[10px] text-slate-400">{item.employee?.email}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-semibold text-slate-800 dark:text-slate-200 text-xs max-w-[180px] truncate" title={item.title}>
                          {item.title}
                        </div>
                        {item.dueDate && (
                          <div className={`text-[9px] mt-0.5 font-medium ${new Date(item.dueDate) < now && item.status !== "Completed" && item.status !== "Resolved" ? "text-rose-500 font-bold" : "text-slate-400"}`}>
                            Due: {new Date(item.dueDate).toLocaleDateString()}
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${getPriorityBadge(item.priority || "Medium")}`}>
                          {item.priority || "Medium"}
                        </span>
                      </td>
                      <td className="p-4 w-28">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${item.progress || 0}%` }} />
                        </div>
                        <span className="text-[9px] text-slate-400 mt-1 block font-semibold">{item.progress || 0}%</span>
                      </td>
                      <td className="p-4">
                        {item.manager ? (
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            <span className="font-semibold text-slate-850 dark:text-slate-205 text-xs">{item.manager.name}</span>
                          </div>
                        ) : (
                          <span className="text-amber-500 font-extrabold bg-amber-50 dark:bg-amber-900/10 border border-amber-200/50 px-2 py-0.5 rounded text-[9px]">
                            Unallocated
                          </span>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${getStatusBadge(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => setSelectedTask(item)}
                          className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/15 hover:bg-indigo-100 dark:hover:bg-indigo-900/25 text-indigo-700 dark:text-indigo-405 font-bold rounded-xl transition-colors border border-indigo-200/40 text-xs cursor-pointer"
                        >
                          {item.manager ? "Reassign" : "Assign Owner"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Manager Allocation Modal */}
        {selectedTask && (
          <div className="modal-overlay" onClick={() => setSelectedTask(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="p-5 bg-slate-900 flex justify-between items-center text-white">
                <div>
                  <h3 className="font-bold text-sm">Allocate Project Manager</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Assign a departmental lead to oversee deliverables</p>
                </div>
                <button
                  onClick={() => setSelectedTask(null)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-405 uppercase tracking-wide mb-1.5">
                    Task Details
                  </label>
                  <div className="bg-slate-50 dark:bg-slate-955 border border-slate-202 dark:border-slate-855 p-3 rounded-xl">
                    <p className="text-xs font-bold text-slate-800 dark:text-white">{selectedTask.title}</p>
                    <p className="text-[10px] text-slate-455 mt-1">
                      Raised by: {selectedTask.employee?.name}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleAssign} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-405 uppercase tracking-wide">
                      Select Departmental Manager
                    </label>
                    <select
                      value={managerToAssign}
                      onChange={(e) => setManagerToAssign(e.target.value)}
                      className="w-full border border-slate-202 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-750 dark:text-slate-300 bg-white dark:bg-slate-900 outline-none"
                    >
                      <option value="">Choose Manager...</option>
                      {managers.map((m) => (
                        <option key={m._id} value={m._id}>
                          {m.name} ({m.email})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTask(null)}
                      className="flex-1 py-2.5 border border-slate-202 dark:border-slate-800 text-slate-505 dark:text-slate-400 font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isAssigning}
                      className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      {isAssigning ? (
                        <>
                          <FaSpinner className="animate-spin w-3 h-3" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        "Confirm Assign"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Tasks;
