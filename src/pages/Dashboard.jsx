function Dashboard() {
  
  const grades = [
    { subject: "Computational Mathematics - I", grade: "B", credits: 4 },
    { subject: "Programming for Problem Solving", grade: "A", credits: 3 },
    { subject: "Applied Chemistry for Engineers", grade: "B", credits: 3 },
    { subject: "Fundamentals of Electrical Engineering", grade: "C", credits: 3 },
    { subject: "Engineering Mechanics for Smart Buildings", grade: "B", credits: 3 },
    { subject: "Environmental Studies", grade: "A", credits: 2 },
  ];

  const attendance = [
    92, 88, 85, 90, 86, 95
  ];

  const gradePoints = {
    "A+": 10,
    "A": 9,
    "B": 8,
    "C": 7,
    "D": 6,
  };

  const totalCredits = grades.reduce((sum, s) => sum + s.credits, 0);

  const totalGradePoints = grades.reduce(
    (sum, s) => sum + gradePoints[s.grade] * s.credits,
    0
  );

  const gpa = (totalGradePoints / totalCredits).toFixed(2);

  const avgAttendance = (
    attendance.reduce((a, b) => a + b, 0) / attendance.length
  ).toFixed(1);

  return (
    <div>
      <h2 style={{ marginBottom: "24px", fontWeight: "600" }}>
        Dashboard Overview
      </h2>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Courses</h3>
          <p style={styles.number}>{grades.length}</p>
        </div>

        <div style={styles.card}>
          <h3>GPA</h3>
          <p style={styles.number}>{gpa}</p>
        </div>

        <div style={styles.card}>
          <h3>Attendance</h3>
          <p style={styles.number}>{avgAttendance}%</p>
        </div>

        <div style={styles.card}>
          <h3>Credits Earned</h3>
          <p style={styles.number}>{totalCredits}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "26px",
    marginTop: "30px",
  },
  card: {
    background: "#ffffff",
    padding: "26px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    transition: "all 0.25s ease",
    borderLeft: "6px solid #f58220",
  },
  number: {
    fontSize: "34px",
    fontWeight: "700",
    marginTop: "12px",
    color: "#f58220",
  },
};

export default Dashboard;
