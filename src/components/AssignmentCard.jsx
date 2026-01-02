import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AssignmentCard({ assignment, role, onPublish, onComplete }) {
  const [submitted, setSubmitted] = useState(false);
  const [answer, setAnswer] = useState("");
  const [showSubmissions, setShowSubmissions] = useState(false);
  const [submissions, setSubmissions] = useState([]);

  // ---------------- TEACHER: fetch submissions ----------------
  const fetchSubmissions = async () => {
    try {
      const res = await api.get(`/teacher/assignment/${assignment._id}/submissions`);
      setSubmissions(res.data);
      setShowSubmissions(true);
    } catch (err) {
      console.error("Error fetching submissions:", err);
    }
  };

  // ---------------- STUDENT: check if already submitted ----------------
  useEffect(() => {
    if (role !== "student") return;

    const getMySubmission = async () => {
      try {
        // ✅ CORRECT URL: remove extra '/student'
        const res = await api.get(`student/assignment/${assignment._id}/submission`);
        setSubmitted(true);
        setAnswer(res.data.answer || "");
      } catch (err) {
        if (err.response?.status === 404) {
          setSubmitted(false); // not submitted yet
        } else {
          console.error("Error checking submission:", err);
        }
      }
    };

    getMySubmission();
  }, [assignment._id, role]);

  // ---------------- STUDENT: submit answer ----------------
  const submitAnswer = async () => {
    if (!answer.trim() || submitted) return;

    setSubmitted(true); // prevent double click

    try {
      await api.post(`student/assignment/${assignment._id}/submit`, { answer });
      console.log("Submitted successfully");
    } catch (err) {
      if (err.response?.status === 409) {
        console.log("Assignment already submitted.");
        setSubmitted(true);
      } else {
        setSubmitted(false);
        console.error("Submit failed:", err);
      }
    }
  };

  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white mb-4">
      <h2 className="text-lg font-semibold">{assignment.title}</h2>
      <p className="text-gray-600 mt-1">{assignment.description}</p>
      <div className="text-sm text-gray-500 mt-2">
        Due Date: {new Date(assignment.dueDate).toLocaleDateString()}
      </div>
      <span className="inline-block mt-2 px-2 py-1 text-xs rounded bg-gray-200">
        {assignment.status}
      </span>

      {/* ---------------- TEACHER BUTTONS ---------------- */}
      {role === "teacher" && (
        <div className="flex gap-2 mt-4 flex-wrap">
          {assignment.status === "Draft" && (
            <button
              onClick={() => onPublish(assignment._id)}
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              Publish
            </button>
          )}
          {assignment.status === "Published" && (
            <button
              onClick={() => onComplete(assignment._id)}
              className="px-3 py-1 bg-green-600 text-white rounded"
            >
              Mark Completed
            </button>
          )}
          <button
            onClick={fetchSubmissions}
            className="px-3 py-1 bg-purple-600 text-white rounded"
          >
            View Submissions
          </button>
        </div>
      )}

      {/* ---------------- STUDENT SUBMISSION ---------------- */}
      {role === "student" && assignment.status === "Published" && (
        <div className="mt-4">
          {submitted ? (
            <p className="text-green-600 font-medium">
              ✅ Answer already submitted
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              <textarea
                className="border p-2 rounded w-full"
                placeholder="Enter your answer..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
              <button
                onClick={submitAnswer}
                disabled={submitted}
                className={`px-3 py-1 rounded text-white ${
                  submitted ? "bg-gray-400 cursor-not-allowed" : "bg-purple-600"
                }`}
              >
                Submit Answer
              </button>
            </div>
          )}
        </div>
      )}

      {/* ---------------- TEACHER VIEW SUBMISSIONS ---------------- */}
      {showSubmissions && (
        <div className="mt-4 border-t pt-2">
          {submissions.length === 0 ? (
            <p className="text-gray-500">No submissions yet.</p>
          ) : (
            submissions.map((s) => (
              <div key={s._id} className="mb-2 p-2 border rounded">
                <p>
                  <b>Student:</b> {s.studentId.name}
                </p>
                <p>
                  <b>Answer:</b> {s.answer}
                </p>
                <p className="text-sm text-gray-500">
                  Submitted: {new Date(s.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
