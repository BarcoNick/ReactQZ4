import './App.css'
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("problems: ", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading Users....</h2>;
  }

    return (
      <div>
        <h1>Users List</h1>
        {users.map(user => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <h3>{user.email}</h3>
          </div>
        ))}
      </div>
    );
}

export default App;
