function Courses() {

  const sem2Subjects = [
    { name: "Computational Mathematics - II", faculty: "Dr. Sayinath Udupa" },
    { name: "Introduction to Object Oriented Programming", faculty: "Dr. Sumith" },
    { name: "Applied Physics for Engineers", faculty: "Dr. Ashwatha Narayan Prabhu" },
    { name: "Fundamentals of Electronics", faculty: "Dr. Prashanth Prabhu" },
    { name: "Fundamentals of Mechanical Engineering", faculty: "Dr. Jonathan Montario" },
    { name: "English", faculty: "Dr. Akshay Shetty" },
  ];

  const sem1Completed = [
    "Computational Mathematics - I",
    "Programming for Problem Solving",
    "Applied Chemistry for Engineers",
    "Fundamentals of Electrical Engineering",
    "Engineering Mechanics for Smart Buildings",
    "Environmental Studies",
  ];

  return (
    <div>
      {}
      <h2 style={styles.title}>Academics</h2>
      <p style={styles.subtitle}>Current Semester: Semester II</p>

      <div style={styles.container}>
        {sem2Subjects.map((course, index) => (
          <div key={index} style={styles.card}>
            <h3>{course.name}</h3>
            <p style={styles.faculty}>
              <strong>Faculty:</strong> {course.faculty}
            </p>
            <span style={styles.ongoing}>Ongoing</span>
          </div>
        ))}
      </div>

      {}
      <h3 style={styles.completedTitle}>Completed Courses (Semester I)</h3>

      <div style={styles.completedBox}>
        {sem1Completed.map((subject, index) => (
          <div key={index} style={styles.completedItem}>
            ✅ {subject}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  title: {
    fontSize: "24px",
    fontWeight: "600",
    marginBottom: "6px",
  },

  subtitle: {
    marginBottom: "24px",
    color: "#666",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  },

  card: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "16px",
    boxShadow: "0 10px 24px rgba(245,130,32,0.25)",
    borderLeft: "6px solid #f58220",
  },

  faculty: {
    marginTop: "10px",
    marginBottom: "14px",
    color: "#444",
  },

  ongoing: {
    background: "#f58220",
    color: "#fff",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
  },

  completedTitle: {
    marginTop: "50px",
    marginBottom: "16px",
    fontSize: "20px",
    fontWeight: "600",
  },

  completedBox: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "20px",
    maxWidth: "900px",
    boxShadow: "0 10px 24px rgba(245,130,32,0.2)",
    borderTop: "5px solid #f58220",
  },

  completedItem: {
    padding: "8px 0",
    color: "#333",
    fontSize: "15px",
  },
};

export default Courses;
