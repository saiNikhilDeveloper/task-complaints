import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from '../pages/Login'
import Home from '../pages/Home'
import Register from '../pages/Register'
import ManagerDashboard from '../pages/manager/ManagerDashboard'
import CreateTask from '../pages/manager/CreateTask'
import UpdateTask from '../pages/manager/UpdateTask'
import EmployeeDashboard from '../pages/employess/EmployeeDashboard'
import SubmitTask from '../pages/employess/SubmitTask'
import MyTasks from '../pages/employess/MyTasks'
import AdminDashboard from '../pages/admin/AdminDashboard'
import Employees from '../pages/Employess'
import Managers from '../pages/Managers'
import Tasks from '../pages/Tasks'
import Reports from '../pages/Reports'

function AppRoutes() {
  return (
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        
        {/* Manager Routes */}
        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/create-task" element={<CreateTask />} />
        <Route path="/reply/:id" element={<UpdateTask />} />
        
        {/* Employee Routes */}
        <Route path="/employee" element={<EmployeeDashboard />} />
        <Route path="/raise-complaint" element={<SubmitTask />} />
        <Route path="/my-tasks" element={<MyTasks />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/employess" element={<Employees />} />
        <Route path="/managers" element={<Managers />} />
        <Route path="/complaints" element={<Tasks />} />
        
        {/* Common Reports Route */}
        <Route path="/reports" element={<Reports />} />
    </Routes>
  )
}

export default AppRoutes