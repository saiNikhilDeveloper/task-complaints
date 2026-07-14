import { useState } from "react";
import Layout from "../../components/Layout";
import { useCreateTaskMutation } from "../../services/managerApi";
import { useGetEmployeesQuery } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { useNavigate } from "react-router-dom";
import { FaSpinner, FaPaperPlane, FaPlusCircle } from "react-icons/fa";

const CreateTask = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const [createTask, { isLoading }] = useCreateTaskMutation();
  const { data: employees = [], isLoading: loadingEmployees } = useGetEmployeesQuery();

  const [form, setForm] = useState({
    title: "",
    description: "",
    employeeId: "",
    priority: "Medium",
    dueDate: "",
    category: "Engineering"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!form.title.trim()) {
      toast.error("Please enter a task name");
      return false;
    }
    if (form.title.length < 5) {
      toast.error("Task title must be at least 5 characters");
      return false;
    }
    if (!form.description.trim()) {
      toast.error("Please describe the task requirements");
      return false;
    }
    if (!form.employeeId) {
      toast.error("Please assign this task to an employee");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await createTask(form).unwrap();
      toast.success("Task created and delegated successfully!");
      setForm({
        title: "",
        description: "",
        employeeId: "",
        priority: "Medium",
        dueDate: "",
        category: "Engineering"
      });
      navigate("/manager");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to create task. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Create & Assign Task</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Designate a new task deliverables list, select ownership, and delegate milestones.</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            
            {/* Title */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-350 uppercase tracking-wider">
                Task Name
              </label>
              <input
                type="text"
                name="title"
                placeholder="e.g. Implement Oauth Authentication Flow"
                value={form.title}
                onChange={handleChange}
                className="input-field dark:input-dark"
              />
              <span className="text-[10px] text-slate-450 block mt-1">
                A concise and action-oriented name for the task deliverables.
              </span>
            </div>

            {/* Project Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-350 uppercase tracking-wider">
                  Project Category
                </label>
                <div className="relative">
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="input-field dark:input-dark appearance-none cursor-pointer bg-white dark:bg-slate-950"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Product">Product Management</option>
                    <option value="QA & Testing">QA & Testing</option>
                    <option value="Devops & Cloud">Devops & Cloud</option>
                    <option value="UX/UI Design">UX/UI Design</option>
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-455 text-xs">▼</span>
                </div>
              </div>

              {/* Priority */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-350 uppercase tracking-wider">
                  Task Priority
                </label>
                <div className="relative">
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                    className="input-field dark:input-dark appearance-none cursor-pointer bg-white dark:bg-slate-950"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-455 text-xs">▼</span>
                </div>
              </div>
            </div>

            {/* Assignee & Due Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-350 uppercase tracking-wider">
                  Assigned Employee
                </label>
                <div className="relative">
                  {loadingEmployees ? (
                    <div className="text-xs text-slate-400 p-2">Loading active personnel...</div>
                  ) : (
                    <select
                      name="employeeId"
                      value={form.employeeId}
                      onChange={handleChange}
                      className="input-field dark:input-dark appearance-none cursor-pointer bg-white dark:bg-slate-950"
                    >
                      <option value="">Select Assignee...</option>
                      {employees.map((emp) => (
                        <option key={emp._id} value={emp._id}>
                          {emp.name} ({emp.email})
                        </option>
                      ))}
                    </select>
                  )}
                  <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-455 text-xs">▼</span>
                </div>
              </div>

              {/* Due Date */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-350 uppercase tracking-wider">
                  Target Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
                  className="input-field dark:input-dark"
                />
              </div>
            </div>

            {/* Detailed Description */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-350 uppercase tracking-wider">
                Detailed Scope & Description
              </label>
              <textarea
                rows="6"
                name="description"
                placeholder="Mention deliverables, acceptance criteria, design specs, and any relevant links..."
                value={form.description}
                onChange={handleChange}
                className="input-field dark:input-dark resize-y"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => navigate("/manager")}
                className="btn-secondary flex-1 cursor-pointer bg-white dark:bg-slate-950 border dark:border-slate-800 text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex-1 cursor-pointer flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="animate-spin w-3.5 h-3.5" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <FaPlusCircle size={12} />
                    <span>Create & Assign</span>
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

export default CreateTask;
