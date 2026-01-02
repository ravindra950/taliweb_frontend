import { useEffect, useState } from "react";
import api from "../api/axios";
import AssignmentCard from "../components/AssignmentCard";

export default function StudentDashboard() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await api.get("/student/assignments");
        setAssignments(res.data);
      } catch (err) {
        console.error("Error fetching assignments:", err);
      }
    };
    fetchAssignments();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>

      {assignments.length === 0 && (
        <p className="text-gray-500">No assignments available</p>
      )}

      {assignments.map((a) => (
        <AssignmentCard key={a._id} assignment={a} role="student" />
      ))}
    </div>
  );
}
