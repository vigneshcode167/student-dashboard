function Grades() {
  const grades = [
    { subject: "Computational Mathematics - I", grade: "B", credits: 4 },
    { subject: "Programming for Problem Solving", grade: "A", credits: 3 },
    { subject: "Applied Chemistry for Engineers", grade: "B", credits: 3 },
    { subject: "Fundamentals of Electrical Engineering", grade: "C", credits: 3 },
    { subject: "Engineering Mechanics for Smart Buildings", grade: "B", credits: 3 },
    { subject: "Environmental Studies", grade: "A", credits: 2 },
  ];

 const gradePoints = {
  "A+": 10,
  A: 9,
  B: 8,
  C: 7,
  D: 6,
};


  const totalCredits = grades.reduce((sum, item) => sum + item.credits, 0);

  const totalGradePoints = grades.reduce(
    (sum, item) => sum + gradePoints[item.grade] * item.credits,
    0
  );

  const gpa = (totalGradePoints / totalCredits).toFixed(2);

  return (
    <div>
      <h2 style={styles.title}>Grades</h2>
      <p style={styles.subtitle}>Semester I (Completed)</p>

      <div style={styles.card}>
        <div style={styles.header}>
          <span>Subject</span>
          <span>Grade</span>
          <span>Credits</span>
        </div>

        {grades.map((item, index) => (
          <div key={index} style={styles.row}>
            <span>{item.subject}</span>
            <span style={styles.grade}>{item.grade}</span>
            <span>{item.credits}</span>
          </div>
        ))}

        {}
        <div style={styles.summary}>
          <div>
            <strong>Total Credits:</strong> {totalCredits}
          </div>
          <div>
            <strong>GPA:</strong>{" "}
            <span style={styles.gpa}>{gpa}</span>
          </div>
        </div>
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
    marginBottom: "20px",
    color: "#666",
  },

  card: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "24px",
    maxWidth: "900px",
    boxShadow: "0 12px 28px rgba(245,130,32,0.25)",
    borderTop: "6px solid #f58220",
  },

  header: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr",
    fontWeight: "700",
    color: "#f58220",
    borderBottom: "2px solid #f3d2b8",
    paddingBottom: "10px",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr",
    padding: "14px 0",
    borderBottom: "1px solid #f1e1d4",
    alignItems: "center",
  },

  grade: {
    fontWeight: "700",
    color: "#e65100",
  },

  summary: {
    marginTop: "24px",
    paddingTop: "16px",
    borderTop: "2px solid #f3d2b8",
    display: "flex",
    justifyContent: "space-between",
    fontSize: "16px",
  },

  gpa: {
    color: "#f58220",
    fontWeight: "700",
    fontSize: "18px",
  },
};

export default Grades;
