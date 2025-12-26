# Student Grade Calculator

A full-stack web application that calculates student grades based on subject marks.

## Features

- Enter student name and multiple subjects with marks
- Backend calculates:
  - **Total Marks**: Sum of all subject marks
  - **Percentage**: (Total Marks / Max Marks) × 100
  - **Grade**: Based on percentage (A+, A, B, C, D, F)
- Beautiful, responsive UI with dark theme
- Real-time validation and error handling

## Grade Scale

| Percentage | Grade |
|------------|-------|
| 90% - 100% | A+    |
| 80% - 89%  | A     |
| 70% - 79%  | B     |
| 60% - 69%  | C     |
| 50% - 59%  | D     |
| Below 50%  | F     |

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation & Running

1. **Install and run the Backend**:
   ```bash
   cd backend
   npm install
   npm start
   ```
   The backend server will run on http://localhost:5000

2. **Install and run the Frontend** (in a new terminal):
   ```bash
   cd frontend
   npm install
   npm start
   ```
   The frontend will open at http://localhost:3000

## API Endpoint

### POST `/api/calculate-grade`

**Request Body:**
```json
{
  "studentName": "John Doe",
  "subjects": [
    { "name": "Mathematics", "marks": 85 },
    { "name": "Physics", "marks": 78 },
    { "name": "Chemistry", "marks": 92 }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "studentName": "John Doe",
    "subjects": [
      { "name": "Mathematics", "marks": 85 },
      { "name": "Physics", "marks": 78 },
      { "name": "Chemistry", "marks": 92 }
    ],
    "totalMarks": 255,
    "maxMarks": 300,
    "percentage": "85.00",
    "grade": "A",
    "remarks": "Excellent performance! Well done!"
  }
}
```

## Project Structure

```
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

