import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import ComplaintCard from "../../components/Complaint";
import { useGetMyComplaintsQuery } from "../../services/complaintApi";
import { Link } from "react-router-dom";
import { FaSearch, FaFilter, FaFolderOpen, FaSpinner, FaPlus, FaTasks } from "react-icons/fa";

const MyTasks = () => {
  const { data: complaints = [], isLoading, refetch } = useGetMyComplaintsQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Force refetch on component mount to bypass RTK cache
  useEffect(() => {
    refetch();
  }, [refetch]);

  // Filter logic
  const filteredTasks = complaints.filter((item) => {
    const matchesSearch =
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    const matchesPriority = priorityFilter === "All" || item.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <FaTasks className="text-blue-600" />
              <span>My Tasks</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Audit the status of your assigned deliverables, manager feedback, and target deadlines.
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => refetch()}
              className="px-3.5 py-2 bg-white dark:bg-slate-955 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors shadow-sm cursor-pointer"
            >
              Refresh Task List
            </button>
            <Link
              to="/raise-complaint"
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md shadow-blue-900/10 cursor-pointer"
            >
              <FaPlus size={10} />
              <span>Submit Task Request</span>
            </Link>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <FaSearch size={13} />
            </span>
            <input
              type="text"
              placeholder="Search tasks by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-202 dark:border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs placeholder-slate-405 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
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
              className="border border-slate-202 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-303 bg-white dark:bg-slate-955 outline-none cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <div className="text-[11px] text-slate-400 font-medium whitespace-nowrap">
              {filteredTasks.length} tasks matched
            </div>
          </div>
        </div>

        {/* Grid List */}
        <div className="grid gap-5">
          {isLoading ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center text-slate-500 space-y-3">
              <FaSpinner className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
              <p className="font-semibold text-xs">Loading task backlog...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3 shadow-sm">
              <FaFolderOpen size={32} className="mx-auto text-slate-300 dark:text-slate-700" />
              <p className="font-bold text-sm text-slate-700 dark:text-slate-300">No tasks registered</p>
              <p className="text-xs max-w-sm mx-auto">
                No matching records are in this queue. Click "Submit Task Request" above to register a new backlog request.
              </p>
            </div>
          ) : (
            filteredTasks.map((item) => (
              <ComplaintCard key={item._id} complaint={item} refetch={refetch} />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MyTasks;
