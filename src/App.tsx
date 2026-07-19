import { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import EnrollmentFlow from "./components/EnrollmentFlow";
import StudentPortal from "./components/StudentPortal";
import { EnrollmentState } from "./types";

export default function App() {
  const [view, setView] = useState<"landing" | "enrollment" | "portal">("landing");
  const [student, setStudent] = useState<EnrollmentState | null>(null);

  // Load enrollment state on mount
  useEffect(() => {
    const raw = localStorage.getItem("cubist_student_session");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.isEnrolled) {
          setStudent(parsed);
        }
      } catch (e) {
        console.error("Failed to parse enrollment session", e);
      }
    }
  }, []);

  const handleEnrollSuccess = (enrollment: EnrollmentState) => {
    setStudent(enrollment);
    localStorage.setItem("cubist_student_session", JSON.stringify(enrollment));
    setView("portal");
  };

  const handleLogout = () => {
    // Return to landing and clear session
    setStudent(null);
    localStorage.removeItem("cubist_student_session");
    setView("landing");
  };

  return (
    <div className="min-h-screen text-cubist-charcoal relative selection:bg-cubist-yellow selection:text-cubist-charcoal">
      {view === "landing" && (
        <LandingPage
          onStartEnrollment={() => setView("enrollment")}
          onEnterDashboard={() => setView("portal")}
          isEnrolled={!!student?.isEnrolled}
          studentName={student?.name}
        />
      )}

      {view === "enrollment" && (
        <EnrollmentFlow
          onBack={() => setView("landing")}
          onEnrollSuccess={handleEnrollSuccess}
        />
      )}

      {view === "portal" && student && (
        <StudentPortal
          student={student}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}
