function Profile() {
  const grades = [
    { subject: "Computational Mathematics - I", grade: "B", credits: 4 },
    { subject: "Programming for Problem Solving", grade: "A", credits: 3 },
    { subject: "Applied Chemistry for Engineers", grade: "B", credits: 3 },
    { subject: "Fundamentals of Electrical Engineering", grade: "C", credits: 3 },
    { subject: "Engineering Mechanics for Smart Buildings", grade: "B", credits: 3 },
    { subject: "Environmental Studies", grade: "A", credits: 2 },
  ];

  const attendance = [92, 88, 85, 90, 86, 95];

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
    <div style={styles.page}>
      {}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.avatar}>V</div>
          <div>
            <h2 style={{ margin: 0 }}>Vignesh</h2>
            <p style={styles.headerSub}>
              CSE · Semester II · Roll No: 2512345678
            </p>
          </div>
        </div>
      </div>

      {}
      <h3 style={styles.subtitle}>My Profile</h3>

      <div style={styles.card}>
        <div style={styles.info}>
          <p><strong>🎓 Branch:</strong> CSE</p>
          <p><strong>📘 Year:</strong> 1st Year</p>
          <p><strong>🆔 Roll No:</strong> 2512345678</p>
          <p><strong>📧 Email:</strong> vignesh@student.edu</p>
        </div>
      </div>

      {}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <p>GPA</p>
          <h3>{gpa}</h3>
        </div>

        <div style={styles.statCard}>
          <p>Attendance</p>
          <h3>{avgAttendance}%</h3>
        </div>

        <div style={styles.statCard}>
          <p>Credits Earned</p>
          <h3>{totalCredits}</h3>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    background: "linear-gradient(180deg, #fff7ef, #fdebd3)",
    minHeight: "100vh",
  },

  header: {
    background: "linear-gradient(90deg, #f58220, #ff9f43)",
    borderRadius: "18px",
    padding: "24px",
    color: "#fff",
    marginBottom: "40px",
    boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
  },

  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  headerSub: {
    margin: "6px 0 0",
    opacity: 0.9,
    fontSize: "14px",
  },

  subtitle: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#333",
  },

  card: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "28px",
    maxWidth: "480px",
    boxShadow: "0 14px 30px rgba(245,130,32,0.25)",
    borderLeft: "6px solid #f58220",
  },

  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "#f58220",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "30px",
    fontWeight: "700",
    color: "#fff",
  },

  info: {
    lineHeight: "2",
    fontSize: "15px",
    color: "#333",
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "18px",
    marginTop: "40px",
    maxWidth: "700px",
  },

  statCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    borderLeft: "5px solid #f58220",
  },
};

export default Profile;
