function Attendance() {

  const attendanceData = [
    { subject: "Computational Mathematics - II", attendance: 92 },
    { subject: "Introduction to Object Oriented Programming", attendance: 88 },
    { subject: "Applied Physics for Engineers", attendance: 85 },
    { subject: "Fundamentals of Electronics", attendance: 90 },
    { subject: "Fundamentals of Mechanical Engineering", attendance: 86 },
    { subject: "English", attendance: 95 },
  ];

  const totalAttendance =
    (
      attendanceData.reduce((sum, item) => sum + item.attendance, 0) /
      attendanceData.length
    ).toFixed(1);

  return (
    <div>
      <h2 style={styles.title}>Attendance</h2>
      <p style={styles.subtitle}>Current Semester: Semester II</p>

      <div style={styles.card}>
        <div style={styles.header}>
          <span>Subject</span>
          <span>Attendance (%)</span>
        </div>

        {attendanceData.map((item, index) => (
          <div key={index} style={styles.row}>
            <span>{item.subject}</span>
            <span
              style={{
                ...styles.percent,
                color: item.attendance < 75 ? "#d32f2f" : "#2e7d32",
              }}
            >
              {item.attendance}%
            </span>
          </div>
        ))}

        {}
        <div style={styles.summary}>
          <strong>Total Attendance:</strong>
          <span style={styles.total}>{totalAttendance}%</span>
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
    gridTemplateColumns: "2fr 1fr",
    fontWeight: "700",
    color: "#f58220",
    borderBottom: "2px solid #f3d2b8",
    paddingBottom: "10px",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    padding: "14px 0",
    borderBottom: "1px solid #f1e1d4",
    alignItems: "center",
  },

  percent: {
    fontWeight: "700",
  },

  summary: {
    marginTop: "24px",
    paddingTop: "16px",
    borderTop: "2px solid #f3d2b8",
    display: "flex",
    justifyContent: "space-between",
    fontSize: "16px",
  },

  total: {
    color: "#f58220",
    fontWeight: "700",
    fontSize: "18px",
  },
};

export default Attendance;
