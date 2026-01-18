import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Grades from "./pages/Grades";
import Profile from "./pages/Profile";
import Attendance from "./pages/Attendance";

function App() {
  return (
    <BrowserRouter>
      {}
      <header style={styles.navbar}>
        <span style={styles.logo}>🎓 Student-Dashboard</span>

        <nav style={styles.navLinks}>
          <NavLink to="/" style={navStyle}>Home</NavLink>
          <NavLink to="/profile" style={navStyle}>Profile</NavLink>
          <NavLink to="/courses" style={navStyle}>Academics</NavLink>
          <NavLink to="/grades" style={navStyle}>Grades</NavLink>
          <NavLink to="/attendance" style={navStyle}>Attendance</NavLink>
        </nav>
      </header>

      {}
      <main style={styles.page}>
        <h1 style={styles.welcome}>Welcome, Vignesh!</h1>

        {}
        <div style={styles.semesterBar}>
          <span style={styles.semDone}>✔ SEM I</span>
          <span style={styles.semActive}>SEM II</span>
          <span style={styles.sem}>SEM III</span>
          <span style={styles.sem}>SEM IV</span>
          <span style={styles.sem}>SEM V</span>
          <span style={styles.sem}>SEM VI</span>
          <span style={styles.sem}>SEM VII</span>
          <span style={styles.sem}>SEM VIII</span>
        </div>

        {}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/grades" element={<Grades />} />
          <Route path="/attendance" element={<Attendance />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

const navStyle = ({ isActive }) => ({
  color: "#fff",
  textDecoration: "none",
  padding: "8px 14px",
  borderRadius: "4px",
  background: isActive ? "#e36f0a" : "transparent",
  fontWeight: "500",
});

const styles = {
  navbar: {
    background: "#f58220",
    padding: "14px 30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logo: {
    color: "#fff",
    fontWeight: "700",
    fontSize: "18px",
  },

  navLinks: {
    display: "flex",
    gap: "10px",
  },

  page: {
    padding: "40px",
    background: "#fff7ef",
    minHeight: "100vh",
  },

  welcome: {
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "24px",
  },

  semesterBar: {
    display: "flex",
    gap: "10px",
    marginBottom: "40px",
    flexWrap: "wrap",
  },

  semDone: {
    background: "#f58220",
    color: "#fff",
    padding: "8px 14px",
    borderRadius: "20px",
    fontWeight: "600",
  },

  semActive: {
    background: "#e36f0a",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "20px",
    fontWeight: "600",
  },

  sem: {
    background: "#eee",
    color: "#555",
    padding: "8px 16px",
    borderRadius: "20px",
  },
};

export default App;
