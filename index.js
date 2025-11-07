const express = require('express');
const app = express();
app.use(express.json());

userdata = [
  { id: 1, name: 'ajay sir', email: 'ajay@gmail.com', subject: 'kotlin', gender: 'male' },
];

app.get('/teacher', (req, res) => {
  res.status(200).json(userdata);
});


app.post('/teacher', (req, res) => {
  const { name, email, subject, gender } = req.body;
  const newId = userdata.length + 1;
  const newTeacher = { id: newId, name, email, subject, gender };
  userdata.push(newTeacher);
  res.status(201).json({ massage: "Teacher add successfully", newTeacher });
});


app.put('/teacher/:id', (req, res) => {
  const { name, email, subject, gender } = req.body;
  const teacherId = parseInt(req.params.id);
  const teacherIndex = userdata.findIndex(t => t.id === teacherId);
  if (teacherIndex !== -1) {
    userdata[teacherIndex] = { id: teacherId, name, email, subject, gender };
    res.json({ message: "Teacher updated successfully", teacher: userdata[teacherIndex] });
  } else {
    res.status(404).json({ message: "Teacher not found" });
  }
});


app.delete('/teacher/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = userdata.findIndex(t => t.id === id);
  if (index !== -1) {
    const deletedTeacher = userdata.splice(index, 1);
    res.json({ message: "Teacher deleted", deletedTeacher });
  } else {
    res.status(404).json({ message: "Teacher not found" });
  }
});


app.listen(3000, () => {
  console.log('server running successfully 3000')
});


