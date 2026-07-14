# TaskFlow Transformation - Task List

## Backend
- [x] Extend complaint.js model (priority, dueDate, progress, On Hold status)
- [x] Update managerController.js (createTask + extended update)
- [x] Update managerRoutes.js (add POST /task route)
- [x] Update complaintController.js (accept priority, dueDate)
- [x] Update adminController.js (minor cleanup)

## Frontend - Setup
- [x] Install recharts
- [x] Update index.html (title, Google Fonts)
- [x] Update index.css (Inter font, glassmorphism, animations)

## Frontend - Components
- [x] Rewrite Navbar.jsx (TaskFlow brand, search, dark mode, date/time)
- [x] Rewrite Sidebar.jsx (task management menu items)
- [x] Rewrite Layout.jsx (dark mode support)
- [x] Rewrite Complaint.jsx → TaskCard.jsx

## Frontend - Pages
- [x] Rewrite Login.jsx (TaskFlow branding)
- [x] Rewrite Register.jsx (TaskFlow branding)
- [x] Rewrite AdminDashboard.jsx (8 KPIs + charts)
- [x] Rewrite ManagerDashboard.jsx (task management)
- [x] Create CreateTask.jsx
- [x] Rewrite ReplyComplaint.jsx → UpdateTask.jsx
- [x] Rewrite EmployeeDashboard.jsx
- [x] Rewrite MyComplaints.jsx → MyTasks.jsx
- [x] Rewrite RaiseComplaint.jsx → SubmitTask.jsx
- [x] Rewrite Complaints.jsx → Tasks.jsx (Admin)
- [x] Update Employess.jsx
- [x] Update Managers.jsx

## Frontend - Services & Routes
- [x] Update managerApi.js (createTask mutation)
- [x] Update complaintApi.js (priority, dueDate)
- [x] Update AppRoutes.jsx (add /create-task, /my-tasks)

## Phase 2 - Reports & Dashboard Polish
- [x] Create Reports.jsx
- [x] Add /reports route in AppRoutes.jsx
- [x] Polish global styling (index.css) for dashboard fitting, fonts, and dark mode
- [x] Polish AdminDashboard.jsx layout
- [x] Polish ManagerDashboard.jsx layout

## Phase 3 - Layout Fitting & Mount Refetching
- [x] Implement responsive padding layout in Layout.jsx
- [x] Fix autofill and input color legibility in index.css
- [x] Add mount refetching in AdminDashboard.jsx
- [x] Add mount refetching in ManagerDashboard.jsx
- [x] Add mount refetching in EmployeeDashboard.jsx
- [x] Add mount refetching in MyTasks.jsx
- [x] Add mount refetching in Tasks.jsx

## Phase 4 - CSS Collision Scope & Dynamic Layout Padding
- [ ] Scope input styles inside index.css
- [ ] Add window width resize tracking and inline padding-left to Layout.jsx
