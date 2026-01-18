import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>🎓 Student</h2>

      <nav style={styles.nav}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            ...styles.link,
            backgroundColor: isActive ? "#e36f0a" : "transparent",
          })}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/courses"
          style={({ isActive }) => ({
            ...styles.link,
            backgroundColor: isActive ? "#e36f0a" : "transparent",
          })}
        >
          Courses
        </NavLink>

        <NavLink
          to="/grades"
          style={({ isActive }) => ({
            ...styles.link,
            backgroundColor: isActive ? "#e36f0a" : "transparent",
          })}
        >
          Grades
        </NavLink>

        <NavLink
          to="/profile"
          style={({ isActive }) => ({
            ...styles.link,
            backgroundColor: isActive ? "#e36f0a" : "transparent",
          })}
        >
          Profile
        </NavLink>
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    minHeight: "100vh",
    background: "#f58220", 
    padding: "20px",
    boxSizing: "border-box",
  },

  title: {
    color: "#ffffff",
    marginBottom: "30px",
    fontSize: "22px",
    fontWeight: "700",
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  link: {
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "16px",
    padding: "10px 14px",
    borderRadius: "6px",
    fontWeight: "500",
    transition: "background 0.2s ease",
  },
};

export default Sidebar;
