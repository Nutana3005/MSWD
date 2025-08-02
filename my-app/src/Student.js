import React from 'react';

function Student() {
  const name = "Gowtham Varma";
  const roll = "CSE 018";
  const branch = "Computer Science";

  return (
    <div style={{ border: '1px solid gray', padding: '10px', margin: '10px' }}>
      <h3>Student Information</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Roll No:</strong> {roll}</p>
      <p><strong>Branch:</strong> {branch}</p>
    </div>
  );
}

export default Student;