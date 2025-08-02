import React, { useState } from 'react';

function PassengerList({ initialPassengers }) {
  const [passengers, setPassengers] = useState(initialPassengers || []);
  const [newPassenger, setNewPassenger] = useState({
    name: '',
    mobile: '',
    source: '',
    destination: '',
    date: '',
  });

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;
    setNewPassenger({ ...newPassenger, [name]: value });
  };

  // Add passenger to list
  const handleAddPassenger = () => {
    const { name, mobile, source, destination, date } = newPassenger;
    if (name && mobile && source && destination && date) {
      setPassengers([...passengers, newPassenger]);
      setNewPassenger({ name: '', mobile: '', source: '', destination: '', date: '' });
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <div>
      <h2>Passenger List</h2>
      <ul>
        {passengers.map((p, index) => (
          <li key={index}>
            {p.name} | {p.mobile} | From: {p.source} | To: {p.destination} | Date: {p.date}
          </li>
        ))}
      </ul>

      <h3>Add New Passenger</h3>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={newPassenger.name}
        onChange={handleChange}
      />
      <input
        type="text"
        name="mobile"
        placeholder="Mobile"
        value={newPassenger.mobile}
        onChange={handleChange}
      />
      <input
        type="text"
        name="source"
        placeholder="Source"
        value={newPassenger.source}
        onChange={handleChange}
      />
      <input
        type="text"
        name="destination"
        placeholder="Destination"
        value={newPassenger.destination}
        onChange={handleChange}
      />
      <input
        type="date"
        name="date"
        value={newPassenger.date}
        onChange={handleChange}
      />
      <button onClick={handleAddPassenger}>Add Passenger</button>
    </div>
  );
}

export default PassengerList;
