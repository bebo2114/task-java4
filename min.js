function generateReport(studentName, score, subject) {
  let grade;
  let status;

  if (score >= 90) {
    grade = "A";
    status = "Excellent 🔥";
  } else if (score >= 75) {
    grade = "B";
    status = "Very Good";
  } else if (score >= 60) {
    grade = "C";
    status = "Good";
  } else {
    grade = "F";
    status = "Needs Improvement 😔";
  }

  const report = `
Student Report
Name: ${studentName}
Subject: ${subject}
Score: ${score}
Grade: ${grade}
Status: ${status}
  `;

  document.write(`
    <div class=report-card>
    <h1>Student Report</h1>
    <p>Name : ${studentName}</p>
    <p>Subject : ${subject}</p>
    <p>Score : ${score}</p>
    <p>Grade : ${grade}</p>
    <p>Status : ${status}</p>
    </div>`);
  return report;
}
generateReport("Ahmed", 90, "Math");
