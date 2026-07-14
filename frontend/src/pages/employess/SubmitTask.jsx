import { useState } from "react";
import Layout from "../../components/Layout";
import { useRaiseComplaintMutation } from "../../services/complaintApi";
import { useToast } from "../../context/ToastContext";
import { useNavigate } from "react-router-dom";
import { FaSpinner, FaPaperPlane, FaTasks } from "react-icons/fa";

const SubmitTask = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const [raiseComplaint, { isLoading }] = useRaiseComplaintMutation();

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!form.title.trim()) {
      toast.error("Please enter a task title");
      return false;
    }
    if (form.title.length < 5) {
      toast.error("Task title must be at least 5 characters");
      return false;
    }
    if (!form.description.trim()) {
      toast.error("Please describe the task requirements or details");
      return false;
    }
    if (form.description.length < 15) {
      toast.error("Please describe the task requirements in more detail (min 15 characters)");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await raiseComplaint(form).unwrap();
      toast.success("Task request submitted successfully!");
      setForm({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
      });
      navigate("/employee");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to submit task request. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Page title info */}
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <FaTasks className="text-blue-600" />
            <span>Submit Task Request</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Submit a new corporate task, suggestion, or deliverable request for lead assignment.</p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Title field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-305 uppercase tracking-wider">
                Task Title
              </label>
              <input
                type="text"
                name="title"
                placeholder="e.g. Set up local development environment for IGRS project"
                value={form.title}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 rounded-xl text-slate-800 dark:text-slate-200 placeholder-slate-400 px-4 py-3 text-xs transition-all outline-none"
              />
              <span className="text-[10px] text-slate-400 block mt-1">
                Provide a short, descriptive summary of the required task.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Priority */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-305 uppercase tracking-wider">
                  Request Priority
                </label>
                <div className="relative">
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 rounded-xl text-slate-800 dark:text-slate-200 placeholder-slate-400 px-4 py-3 text-xs transition-all outline-none appearance-none cursor-pointer"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-500">
                    ▼
                  </span>
                </div>
              </div>

              {/* Due Date */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-305 uppercase tracking-wider">
                  Proposed Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 rounded-xl text-slate-800 dark:text-slate-200 placeholder-slate-400 px-4 py-2.5 text-xs transition-all outline-none"
                />
              </div>
            </div>

            {/* Description textarea */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-305 uppercase tracking-wider">
                Detailed Scope / Deliverables
              </label>
              <textarea
                rows="6"
                name="description"
                placeholder="Mention any credentials required, setup configurations, reference repos, or specifications..."
                value={form.description}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 rounded-xl text-slate-800 dark:text-slate-200 placeholder-slate-400 px-4 py-3 text-xs transition-all outline-none"
              />
              <span className="text-[10px] text-slate-400 block mt-1">
                Provide enough context so that the assigned manager can review and execute this task promptly.
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => navigate("/employee")}
                className="flex-1 py-3 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold text-xs rounded-xl hover:bg-slate-55 dark:hover:bg-slate-950 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="animate-spin w-3.5 h-3.5" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={11} />
                    <span>Submit Request</span>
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

export default SubmitTask;
