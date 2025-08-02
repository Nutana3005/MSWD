import React, { useState } from 'react';

function StudentAttendance({ students }) {
  const [studentList, setStudentList] = useState(students || []);

  const toggleAttendance = (id) => {
    const updatedList = studentList.map((student) =>
      student.id === id ? { ...student, absent: !student.absent } : student
    );
    setStudentList(updatedList);
  };

  return (
    <div>
      <h2>Student Attendance</h2>
      <ul>
        {studentList.map((student) => (
          <li key={student.id}>
            <strong>{student.name}</strong> | Branch: {student.branch} | Absent:
            <input
              type="checkbox"
              checked={student.absent}
              onChange={() => toggleAttendance(student.id)}
              style={{ marginLeft: '10px' }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentAttendance;
