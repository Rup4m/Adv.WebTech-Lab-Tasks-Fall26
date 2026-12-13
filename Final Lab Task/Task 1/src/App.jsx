
import DashboardHeader from "./components/dashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import "./App.css";

const students = [
  {
    name: "Rahim Ahmed",
    id: "2024001",
    
    
    gpa: 3.85,
    major: "Computer Science",
    courses: [
      { name: "React", color: "#dbeafe" },
      { name: "Database", color: "#dcfce7" },
    ],
  },
  {
    name: "Nusrat Jahan",
    id: "2024002",
    avatar: "👩‍🎓",
    gpa: 3.92,
    major: "Software Engineering",
    courses: [
      { name: "JavaScript", color: "#fef3c7" },
      { name: "Networking", color: "#ede9fe" },
    ],
  },
  {
    name: "Sakib Hasan",
    id: "2024003",
    avatar: "👨‍💻",
    gpa: 3.65,
    major: "Computer Science",
    courses: [
      { name: "Python", color: "#dbeafe" },
      { name: "React", color: "#dcfce7" },
    ],
  },
  {
    name: "Ayesha Rahman",
    id: "2024004",
    avatar: "👩‍💻",
    gpa: 3.78,
    major: "Information Technology",
    courses: [
      { name: "Database", color: "#fce7f3" },
      { name: "JavaScript", color: "#fef3c7" },
    ],
  },
];

function App() {
  return (
    <div className="app-container" id="overview">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Manage students, courses and academic performance."
        totalStudents={students.length}
      />

      <main>
        <section className="stats-section">
          <StatBadge label="Total Students" value={students.length} />
          <StatBadge label="Average GPA" value="3.80" />
          <StatBadge label="Total Credits" value="360" />
        </section>

        <section className="students-section" id="students">
          <div className="section-heading">
            <div>
              <h2>Our Students</h2>
              <p>Student academic information and enrolled courses.</p>
            </div>
            <span>{students.length} Students</span>
          </div>

          <div className="students-grid">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                id={student.id}
                avatar={student.avatar}
                gpa={student.gpa}
                major={student.major}
                courses={student.courses}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
