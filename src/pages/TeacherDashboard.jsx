import { useEffect, useState } from "react";
import api from "../api/axios";
import AssignmentCard from "../components/AssignmentCard";

/* ================= CREATE FORM ================= */
function CreateAssignmentForm({ onCreate, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    onCreate({ title, description, dueDate });
  };

  return (
    <div className="border p-4 rounded bg-white shadow mb-6">
      <h2 className="text-lg font-semibold mb-3">Create Assignment</h2>
      <form onSubmit={submitHandler} className="space-y-3">
        <input
          className="w-full border p-2 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full border p-2 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="date"
          className="w-full border p-2 rounded"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            Save as Draft
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

/* ================= DASHBOARD ================= */
export default function TeacherDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [filter, setFilter] = useState("All");
  const [showCreate, setShowCreate] = useState(false);

  const fetchAssignments = async () => {
    try {
      const res = await api.get("/teacher/assignments");
      setAssignments(res.data);
    } catch (err) {
      console.error("Error fetching assignments:", err);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const createAssignment = async (data) => {
    try {
      await api.post("/teacher/assignment", data);
      setShowCreate(false);
      fetchAssignments();
    } catch (err) {
      console.error("Error creating assignment:", err);
    }
  };

  const publishAssignment = async (id) => {
    try {
      await api.patch(`/teacher/assignment/${id}/publish`);
      fetchAssignments();
    } catch (err) {
      console.error("Error publishing assignment:", err);
    }
  };

  const completeAssignment = async (id) => {
    try {
      await api.patch(`/teacher/assignment/${id}/complete`);
      fetchAssignments();
    } catch (err) {
      console.error("Error completing assignment:", err);
    }
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((a) => a.status === filter);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
        <button
          onClick={() => setShowCreate(true)}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          + Create Assignment
        </button>
      </div>

      {/* CREATE FORM */}
      {showCreate && (
        <CreateAssignmentForm
          onCreate={createAssignment}
          onCancel={() => setShowCreate(false)}
        />
      )}

      {/* FIRST LOGIN */}
      {assignments.length === 0 && !showCreate && (
        <p className="text-center text-gray-500 mt-10">
          No assignments yet. Click <b>Create Assignment</b> to get started.
        </p>
      )}

      {/* FILTERS */}
      {assignments.length > 0 && (
        <div className="flex gap-3 mb-4">
          {["All", "Draft", "Published", "Completed"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1 rounded ${
                filter === s ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* LIST */}
      {filteredAssignments.map((a) => (
        <AssignmentCard
          key={a._id}
          assignment={a}
          role="teacher"
          onPublish={publishAssignment}
          onComplete={completeAssignment}
        />
      ))}
    </div>
  );
}
