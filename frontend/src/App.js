import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [studentName, setStudentName] = useState('');
  const [subjects, setSubjects] = useState([
    { name: '', marks: '' }
  ]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubjectChange = (index, field, value) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[index][field] = value;
    setSubjects(updatedSubjects);
  };

  const addSubject = () => {
    setSubjects([...subjects, { name: '', marks: '' }]);
  };

  const removeSubject = (index) => {
    if (subjects.length > 1) {
      const updatedSubjects = subjects.filter((_, i) => i !== index);
      setSubjects(updatedSubjects);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await axios.post('http://localhost:5000/api/calculate-grade', {
        studentName,
        subjects: subjects.map(s => ({
          name: s.name,
          marks: parseFloat(s.marks)
        }))
      });

      if (response.data.success) {
        setResult(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStudentName('');
    setSubjects([{ name: '', marks: '' }]);
    setResult(null);
    setError('');
  };

  const getGradeColor = (grade) => {
    const colors = {
      'A+': '#00d26a',
      'A': '#00d26a',
      'B': '#7ed957',
      'C': '#ffb800',
      'D': '#ff8c00',
      'F': '#ff4444'
    };
    return colors[grade] || '#ffffff';
  };

  return (
    <div className="app">
      <div className="background-pattern"></div>
      
      <div className="container">
        <header className="header">
          <div className="logo">
            <span className="logo-icon">📊</span>
            <h1>Grade Calculator</h1>
          </div>
          <p className="tagline">Enter your marks, get instant results</p>
        </header>

        <main className="main-content">
          <form onSubmit={handleSubmit} className="grade-form">
            <div className="form-section">
              <label className="form-label">
                <span className="label-icon">👤</span>
                Student Name
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your full name"
                className="form-input"
                required
              />
            </div>

            <div className="form-section">
              <label className="form-label">
                <span className="label-icon">📚</span>
                Subjects & Marks
              </label>
              
              <div className="subjects-list">
                {subjects.map((subject, index) => (
                  <div key={index} className="subject-row" style={{ animationDelay: `${index * 0.1}s` }}>
                    <input
                      type="text"
                      value={subject.name}
                      onChange={(e) => handleSubjectChange(index, 'name', e.target.value)}
                      placeholder="Subject name"
                      className="form-input subject-name"
                      required
                    />
                    <input
                      type="number"
                      value={subject.marks}
                      onChange={(e) => handleSubjectChange(index, 'marks', e.target.value)}
                      placeholder="Marks"
                      min="0"
                      max="100"
                      className="form-input marks-input"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => removeSubject(index)}
                      className="btn-remove"
                      disabled={subjects.length === 1}
                      title="Remove subject"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <button type="button" onClick={addSubject} className="btn-add">
                <span>+</span> Add Subject
              </button>
            </div>

            {error && (
              <div className="error-message">
                <span>⚠️</span> {error}
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? (
                  <span className="loading-spinner"></span>
                ) : (
                  <>Calculate Grade</>
                )}
              </button>
              <button type="button" onClick={resetForm} className="btn-reset">
                Reset
              </button>
            </div>
          </form>

          {result && (
            <div className="result-card">
              <div className="result-header">
                <h2>📋 Result Card</h2>
                <span className="student-name">{result.studentName}</span>
              </div>

              <div className="subjects-result">
                <h3>Subject-wise Marks</h3>
                <div className="subjects-grid">
                  {result.subjects.map((subject, index) => (
                    <div key={index} className="subject-card">
                      <span className="subject-title">{subject.name}</span>
                      <span className="subject-marks">{subject.marks}/100</span>
                      <div className="marks-bar">
                        <div 
                          className="marks-fill" 
                          style={{ 
                            width: `${subject.marks}%`,
                            backgroundColor: subject.marks >= 50 ? 'var(--success)' : 'var(--error)'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span className="stat-label">Total Marks</span>
                  <span className="stat-value">{result.totalMarks}/{result.maxMarks}</span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Percentage</span>
                  <span className="stat-value">{result.percentage}%</span>
                </div>
                <div className="stat-card grade-card">
                  <span className="stat-label">Grade</span>
                  <span 
                    className="stat-value grade-value" 
                    style={{ color: getGradeColor(result.grade) }}
                  >
                    {result.grade}
                  </span>
                </div>
              </div>

              <div className="remarks-section">
                <span className="remarks-icon">💬</span>
                <p className="remarks-text">{result.remarks}</p>
              </div>
            </div>
          )}
        </main>

        <footer className="footer">
          <p>Made with ❤️ for Students</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

