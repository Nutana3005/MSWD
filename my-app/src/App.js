
import React from 'react';
import Greeting from './Greeting';
import Student from './Student';
import PassengerList from './PassengerList';
import StudentAttendance from './StudentAttendance';


function App() {
   const samplePassengers = [
    {
      name: 'Gowtham',
      mobile: '9876543210',
      source: 'Hyderabad',
      destination: 'Chennai',
      date: '2025-07-20',
    },
  ];
  const studentData = [
    { id: 1, name: 'Akhil', branch: 'CSE', absent: false },
    { id: 2, name: 'Nutana', branch: 'ECE', absent: true },
    { id: 3, name: 'Ravi', branch: 'MECH', absent: false },
    { id: 4, name: 'Sasmita', branch: 'ECE', absent: true },
    { id: 5, name: 'Gowtham', branch: 'CSE', absent: true },
    { id: 6, name: 'Sukumar', branch: 'MECH', absent: false },
  ];

  return (
    <div>
      <h1>My React App</h1>
      <Greeting />
      <Student/>
     <div className="App">
      <PassengerList initialPassengers={samplePassengers} />
    </div>
     <div className="App">
      <StudentAttendance students={studentData} />
    </div>
    </div>
   
  );
}


export default App;