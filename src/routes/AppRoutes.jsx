import { Routes, Route } from "react-router-dom";
// import Login from "../pages/Login";
import TeacherDashboard from "../pages/TeacherDashboard";
import StudentDashboard from "../pages/StudentDashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import AuthForm from "../pages/AuthForm"; // single form for login/signup

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AuthForm />} />
<Route path="/teacher" element={<TeacherDashboard />} />
<Route path="/student" element={<StudentDashboard />} />

      <Route
        path="/teacher"
        element={
          
          <ProtectedRoute role="teacher">
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
