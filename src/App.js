import React, { useState, useEffect } from 'react';
import TaskInput from './components/TaskInput';
import Column from './components/TaskItem'; 
import './App.css';

const API_BASE_URL = "http://localhost:8080/api/todos";

const App = () => {
  const [tasks, setTasks] = useState([]); // Initialize as empty array

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_BASE_URL);
      const fetchedData = await response.json();
      setTasks(Array.isArray(fetchedData) ? fetchedData : []);
    } catch (error) {
      console.error("Backend offline:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (text, cat) => {
    const newTask = {
      name: text,
      pending: cat === 'pending',
      completed: cat === 'completed'
    };

    await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask)
    });
    fetchTasks();
  };

  const deleteItem = async (id) => {
    await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
    fetchTasks();
  };

  return (
    <div className="app-container">
      <TaskInput onAdd={addTask} />

      <div className="container" style={{ display: 'flex', gap: '20px' }}>
        <Column 
          title="Pending" 
          tasks={tasks.filter(t => t.pending)} 
          onDeleteItem={deleteItem}
          onEditItem={(t) => console.log("Edit", t)}
        />
        <Column 
          title="Completed" 
          tasks={tasks.filter(t => t.completed)} 
          onDeleteItem={deleteItem}
          onEditItem={(t) => console.log("Edit", t)}
        />
        <Column 
          title="New Events" 
          tasks={tasks.filter(t => !t.pending && !t.completed)} 
          onDeleteItem={deleteItem}
          onEditItem={(t) => console.log("Edit", t)}
        />
      </div>
    </div>
  );
};

export default App;