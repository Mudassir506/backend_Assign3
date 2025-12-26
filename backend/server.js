const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Function to calculate grade based on percentage
function calculateGrade(percentage) {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
}

// Route to calculate student grades
app.post('/api/calculate-grade', (req, res) => {
    try {
        const { studentName, subjects } = req.body;

        // Validation
        if (!studentName || !studentName.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Student name is required'
            });
        }

        if (!subjects || !Array.isArray(subjects) || subjects.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'At least one subject with marks is required'
            });
        }

        // Validate each subject
        for (const subject of subjects) {
            if (!subject.name || !subject.name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: 'Each subject must have a name'
                });
            }
            if (subject.marks === undefined || subject.marks === null || isNaN(subject.marks)) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid marks for subject: ${subject.name}`
                });
            }
            if (subject.marks < 0 || subject.marks > 100) {
                return res.status(400).json({
                    success: false,
                    message: `Marks must be between 0 and 100 for subject: ${subject.name}`
                });
            }
        }

        // Calculate total marks
        const totalMarks = subjects.reduce((sum, subject) => sum + Number(subject.marks), 0);
        const maxMarks = subjects.length * 100;

        // Calculate percentage
        const percentage = (totalMarks / maxMarks) * 100;

        // Calculate grade
        const grade = calculateGrade(percentage);

        // Send response
        res.json({
            success: true,
            data: {
                studentName: studentName.trim(),
                subjects: subjects.map(s => ({
                    name: s.name.trim(),
                    marks: Number(s.marks)
                })),
                totalMarks,
                maxMarks,
                percentage: percentage.toFixed(2),
                grade,
                remarks: getRemarks(grade)
            }
        });

    } catch (error) {
        console.error('Error calculating grade:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Function to get remarks based on grade
function getRemarks(grade) {
    const remarks = {
        'A+': 'Outstanding! Keep up the excellent work!',
        'A': 'Excellent performance! Well done!',
        'B': 'Good job! Keep improving!',
        'C': 'Satisfactory. There is room for improvement.',
        'D': 'Needs improvement. Work harder!',
        'F': 'Failed. Please put in more effort.'
    };
    return remarks[grade] || 'No remarks available';
}

// Health check route
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

