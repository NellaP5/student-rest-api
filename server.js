const express = require('express');
const app = express();

app.use(express.json());

//sample data
let students = [
  { id: 1, name: 'Alice', course: 'IT' },
  { id: 2, name: 'Brian', course: 'Computer Science' }
];

// Home route
app.get('/', (req, res) => {
  res.send('Student REST API is running');
});

// Get all students
app.get('/students', (req, res) => {
  res.json(students);
});

// Add a student
app.post('/students', (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Update student
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  student.name = req.body.name;
  student.course = req.body.course;

  res.json(student);
});

// Delete student
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter(s => s.id !== id);

  res.json({ message: 'Student deleted successfully' });
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});