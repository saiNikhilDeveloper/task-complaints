import React, { useState } from "react";
import { FaUserTie, FaRegCommentDots, FaClock, FaCheckCircle, FaExclamationCircle, FaSpinner, FaPaperclip, FaExclamationTriangle, FaArrowUp, FaPlus, FaCheck } from "react-icons/fa";
import { useUpdateTaskProgressMutation } from "../services/complaintApi";
import { useToast } from "../context/ToastContext";
import { useSelector } from "react-redux";

const ComplaintCard = ({ complaint, refetch }) => {
  const toast = useToast();
  const user = useSelector((state) => state.auth.user);
  const isEmployee = user?.role === "employee";
  
  const [updateProgress, { isLoading: isUpdating }] = useUpdateTaskProgressMutation();
  const [showProgressSlider, setShowProgressSlider] = useState(false);
  const [progressVal, setProgressVal] = useState(complaint.progress || 0);
  const [statusVal, setStatusVal] = useState(complaint.status || "Pending");
  const [newComment, setNewComment] = useState("");
  const [commentsList, setCommentsList] = useState([
    { author: complaint.manager?.name || "Manager", text: complaint.managerReply || "Initial assignment feedback.", time: "System Note" }
  ].filter(c => c.text));

  const getPriorityStyles = (priority) => {
    switch (priority) {
      case "Critical":
        return "bg-rose-500/10 text-rose-500 border border-rose-500/20";
      case "High":
        return "bg-amber-500/10 text-amber-600 border border-amber-500/20";
      case "Medium":
        return "bg-blue-500/10 text-blue-600 border border-blue-500/20";
      case "Low":
      default:
        return "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20";
    }
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "Completed":
      case "Resolved":
        return {
          bg: "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20",
          dot: "bg-emerald-500",
          icon: <FaCheckCircle className="text-emerald-500" />,
        };
      case "In Progress":
        return {
          bg: "bg-blue-500/10 text-blue-600 border border-blue-500/20",
          dot: "bg-blue-500",
          icon: <FaSpinner className="text-blue-500 animate-spin" />,
        };
      case "On Hold":
      case "Rejected":
        return {
          bg: "bg-rose-500/10 text-rose-500 border border-rose-500/20",
          dot: "bg-rose-500",
          icon: <FaExclamationCircle className="text-rose-500" />,
        };
      case "Pending":
      default:
        return {
          bg: "bg-amber-500/10 text-amber-600 border border-amber-500/20",
          dot: "bg-amber-500",
          icon: <FaClock className="text-amber-500" />,
        };
    }
  };

  const statusStyle = getStatusStyles(complaint.status);
  
  const formattedDate = complaint.createdAt
    ? new Date(complaint.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Date Unknown";

  const formattedDueDate = complaint.dueDate
    ? new Date(complaint.dueDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "No due date";

  const isOverdue = complaint.dueDate && new Date(complaint.dueDate) < new Date() && complaint.status !== "Completed" && complaint.status !== "Resolved";

  const handleUpdateProgressSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProgress({
        id: complaint._id,
        progress: Number(progressVal),
        status: statusVal
      }).unwrap();
      toast.success("Task progress updated successfully!");
      setShowProgressSlider(false);
      if (refetch) refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to update progress");
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setCommentsList([...commentsList, { author: user?.name || "You", text: newComment, time: "Just now" }]);
    setNewComment("");
    toast.success("Comment added!");
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight truncate">
              {complaint.title}
            </h3>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${getPriorityStyles(complaint.priority)}`}>
              {complaint.priority || "Medium"}
            </span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500 text-xs">
            <span className="flex items-center gap-1">
              <FaClock size={11} />
              <span>Created {formattedDate}</span>
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span className={`flex items-center gap-1 font-medium ${isOverdue ? "text-rose-500 font-bold" : ""}`}>
              {isOverdue && <FaExclamationTriangle size={11} className="animate-bounce" />}
              <span>Due: {formattedDueDate} {isOverdue && "(Overdue)"}</span>
            </span>
          </div>
        </div>
        
        {/* Status Badge */}
        <span
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${statusStyle.bg}`}
        >
          {statusStyle.icon}
          <span>{complaint.status}</span>
        </span>
      </div>

      {/* Description */}
      <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-100 dark:border-slate-900">
        <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-wider mb-1.5">
          Task Description
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
          {complaint.description}
        </p>
      </div>

      {/* Progress Bar & Slider */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="font-semibold text-slate-500 dark:text-slate-400">Task Completion Progress</span>
          <span className="font-bold text-blue-600 dark:text-blue-400">{complaint.progress || 0}%</span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-600 to-cyan-500 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${complaint.progress || 0}%` }}
          />
        </div>

        {/* Employee update widget */}
        {isEmployee && (
          <div className="pt-1">
            {!showProgressSlider ? (
              <button
                onClick={() => setShowProgressSlider(true)}
                className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-500 font-bold flex items-center gap-1 transition-colors"
              >
                <span>Update Progress & Status</span>
              </button>
            ) : (
              <form onSubmit={handleUpdateProgressSubmit} className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-150 dark:border-slate-850 space-y-3 mt-2 animate-slide-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                      Progress: {progressVal}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={progressVal}
                      onChange={(e) => setProgressVal(e.target.value)}
                      className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                      Status
                    </label>
                    <select
                      value={statusVal}
                      onChange={(e) => setStatusVal(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 outline-none"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="On Hold">On Hold</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowProgressSlider(false)}
                    className="px-2.5 py-1.5 border border-slate-200 dark:border-slate-800 text-slate-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold flex items-center gap-1 shadow-sm"
                  >
                    {isUpdating ? <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FaCheck size={10} />}
                    Save Update
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Footer Details - Manager assignment */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
        {/* Manager Details */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 flex-shrink-0">
            <FaUserTie size={12} />
          </div>
          <div>
            <h5 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Assigned Manager
            </h5>
            {complaint.manager ? (
              <div className="mt-0.5">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {complaint.manager.name}
                </p>
                <p className="text-[10px] text-slate-400">
                  {complaint.manager.email}
                </p>
              </div>
            ) : (
              <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold mt-0.5">
                Awaiting Lead Assignment
              </p>
            )}
          </div>
        </div>

        {/* Attachments Section */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 flex-shrink-0">
            <FaPaperclip size={12} />
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Attachments & Deliverables
            </h5>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 italic">No files attached.</span>
              <button 
                onClick={() => toast.success("Attachment dialog simulated!")}
                className="text-[10px] text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5 font-bold"
              >
                <FaPlus size={8} /> Attach File
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
        <h5 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <FaRegCommentDots />
          <span>Comments & Activity Log ({commentsList.length})</span>
        </h5>
        
        {commentsList.length > 0 ? (
          <div className="space-y-2 mb-3 max-h-28 overflow-y-auto pr-1">
            {commentsList.map((comm, idx) => (
              <div key={idx} className="bg-slate-50/50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-900 p-2 rounded-lg text-[11px] leading-relaxed">
                <div className="flex justify-between text-slate-500 font-semibold mb-0.5">
                  <span>{comm.author}</span>
                  <span className="text-[9px] font-normal">{comm.time}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">{comm.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400 italic mb-3">No activity logs recorded yet.</p>
        )}

        <form onSubmit={handleAddComment} className="flex gap-2">
          <input
            type="text"
            placeholder="Add update comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 outline-none transition-all"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white rounded-lg px-3 py-1 font-bold text-xs shadow-sm hover:shadow active:scale-[0.98] transition-all"
          >
            Comment
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintCard;