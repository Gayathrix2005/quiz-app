const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let students = [
    { id: 1, name: "Anjali", course: "Math" },
    { id: 2, name: "Ravi", course: "Science" }
];

// GET all students
app.get("/", (req, res) => {
    res.json(students);
});

app.get("/students", (req, res) => {
    res.json(students);
});

// POST → add new student
app.post("/students", (req, res) => {
    const newStudent = req.body;
    students.push(newStudent);
    res.send("Student added successfully");
});

// PUT → update student fully
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { name, course } = req.body;

    const student = students.find(s => s.id === id);

    if (student) {
        student.name = name || student.name;
        student.course = course || student.course;

        res.json(student);
    } else {
        res.status(404).send("Student not found");
    }
});

// DELETE → delete student
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).send("Student not found");
    }

    students.splice(index, 1);
    res.send("Student deleted successfully");
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
