import React from 'react';

// Inline styles for basic styling
const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center',
  },
  header: {
    fontSize: '2rem',
    marginBottom: '20px',
    color: '#2c3e50',
  },
  section: {
    marginBottom: '20px',
    textAlign: 'left',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    marginBottom: '10px',
    color: '#2980b9',
  },
  paragraph: {
    lineHeight: '1.6',
    color: '#34495e',
  },
  list: {
    listStyleType: 'disc',
    marginLeft: '20px',
  },
};

const About = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.header}>About Exams Evaluation</h1>
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>What is Exams Evaluation?</h2>
        <p style={styles.paragraph}>
          Exams evaluation is the process of assessing and grading students' performance on tests and examinations.
          It involves analyzing students' answers to determine their understanding of the subject matter, their problem-solving skills, and their ability to apply knowledge in practical scenarios.
        </p>
      </div>
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Key Components</h2>
        <ul style={styles.list}>
          <li style={styles.paragraph}>Objective assessment of answers to ensure consistency and fairness.</li>
          <li style={styles.paragraph}>Use of rubrics and grading criteria to evaluate different aspects of student performance.</li>
          <li style={styles.paragraph}>Incorporation of various types of questions such as multiple-choice, short answer, and essay questions.</li>
          <li style={styles.paragraph}>Feedback provision to help students understand their mistakes and areas for improvement.</li>
        </ul>
      </div>
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Benefits of Effective Exams Evaluation</h2>
        <p style={styles.paragraph}>
          Effective exams evaluation provides several benefits:
        </p>
        <ul style={styles.list}>
          <li style={styles.paragraph}>Accurate measurement of student learning and achievement.</li>
          <li style={styles.paragraph}>Identification of strengths and weaknesses in both students and the educational program.</li>
          <li style={styles.paragraph}>Improvement of teaching methods based on evaluation outcomes.</li>
          <li style={styles.paragraph}>Enhanced transparency and fairness in grading processes.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
