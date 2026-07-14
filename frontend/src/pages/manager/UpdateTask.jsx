import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { useReplyComplaintMutation, useGetComplaintsQuery } from "../../services/managerApi";
import { useToast } from "../../context/ToastContext";
import { FaSpinner, FaChevronLeft, FaPaperPlane, FaTasks, FaInfoCircle, FaCalendarAlt, FaSlidersH } from "react-icons/fa";

const UpdateTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const { data: tasks = [], isLoading: loadingTasks } = useGetComplaintsQuery();
  const [replyComplaint, { isLoading }] = useReplyComplaintMutation();

  const currentTask = tasks.find(t => t._id === id);

  const [reply, setReply] = useState("");
  const [status, setStatus] = useState("In Progress");
  const [priority, setPriority] = useState("Medium");
  const [progress, setProgress] = useState(0);
  const [dueDate, setDueDate] = useState("");

  // Sync state when currentTask is loaded
  useEffect(() => {
    if (currentTask) {
      setReply(currentTask.managerReply || "");
      setStatus(currentTask.status || "In Progress");
      setPriority(currentTask.priority || "Medium");
      setProgress(currentTask.progress || 0);
      if (currentTask.dueDate) {
        setDueDate(new Date(currentTask.dueDate).toISOString().split('T')[0]);
      }
    }
  }, [currentTask]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!reply.trim()) {
      toast.error("Please enter a status comment or resolution note");
      return;
    }

    try {
      await replyComplaint({
        id,
        reply,
        status,
        priority,
        progress: Number(progress),
        dueDate
      }).unwrap();

      toast.success("Task details and status updated successfully!");
      navigate("/manager");
    } catch (err) {
      toast.error(err?.data?.message || "Failed to update task");
    }
  };

  if (loadingTasks) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <FaSpinner className="w-10 h-10 animate-spin text-blue-600" />
        </div>
      </Layout>
    );
  }

  if (!currentTask) {
    return (
      <Layout>
        <div className="max-w-md mx-auto text-center py-12 space-y-4">
          <div className="text-4xl">🔍</div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Task Not Found</h2>
          <p className="text-xs text-slate-400">The task you are trying to manage could not be loaded or is not assigned to you.</p>
          <button onClick={() => navigate("/manager")} className="btn-primary text-xs cursor-pointer">Back to Dashboard</button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6 max-w-3xl mx-auto animate-slide-in">
        <div>
          <button
            onClick={() => navigate("/manager")}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors text-xs font-semibold cursor-pointer"
          >
            <FaChevronLeft size={10} />
            <span>Back to Dashboard</span>
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
            <div>
              <h2 className="text-sm font-bold flex items-center gap-2">
                <FaTasks className="text-blue-400" />
                <span>Task Administration</span>
              </h2>
              <p className="text-[10px] text-slate-400 mt-0.5">Configure priority, due date targets, completion metrics, and delegate notes.</p>
            </div>
            <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-bold border border-slate-700">
              ID: {id?.substring(0, 8)}...
            </span>
          </div>

          <div className="p-5 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 space-y-2">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">{currentTask.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{currentTask.description}</p>
            <div className="pt-2 flex items-center gap-3 text-[10px] font-bold text-slate-400">
              <span>Assignee: <span className="text-slate-700 dark:text-slate-300">{currentTask.employee?.name}</span></span>
              <span>•</span>
              <span>Registered: <span className="text-slate-700 dark:text-slate-300">{new Date(currentTask.createdAt).toLocaleDateString()}</span></span>
            </div>
          </div>

          <form onSubmit={submitHandler} className="p-6 space-y-6" noValidate>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Select Status */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                  Task Status
                </label>
                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 focus:border-blue-500 outline-none cursor-pointer appearance-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400 text-xs">▼</span>
                </div>
              </div>

              {/* Select Priority */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                  Task Priority
                </label>
                <div className="relative">
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 focus:border-blue-500 outline-none cursor-pointer appearance-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400 text-xs">▼</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Progress Slider */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide flex justify-between">
                  <span>Task Completion: {progress}%</span>
                  <FaSlidersH />
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={progress}
                    onChange={(e) => setProgress(e.target.value)}
                    className="flex-1 accent-blue-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                  />
                </div>
              </div>

              {/* Target Due Date */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide flex items-center gap-1">
                  <FaCalendarAlt size={10} />
                  <span>Update Due Date</span>
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            {/* Comments / Update Notes */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide flex items-center gap-1">
                <FaInfoCircle size={10} />
                <span>Comments & Status Notes</span>
              </label>
              <textarea
                rows="6"
                placeholder="List progress comments, blockages, steps completed..."
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 focus:border-blue-500 outline-none transition-all placeholder-slate-455"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => navigate("/manager")}
                className="flex-1 py-3 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Discard Draft
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="animate-spin w-3.5 h-3.5" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={11} />
                    <span>Apply Updates</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default UpdateTask;
