import React, { useState } from 'react';

const TaskInput = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [cat, setCat] = useState('pending');

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text, cat);
    setText('');
  };

  return (
    <div className="input-section">
      <input 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="New Task..." 
      />
      <select value={cat} onChange={(e) => setCat(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="newEvent">New Event</option>
        <option value="completed">Completed</option>
      </select>
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
};

export default TaskInput;