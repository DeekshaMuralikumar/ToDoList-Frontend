// TaskItem.js
const TaskItem = ({ text, showActions, onEdit, onDelete }) => (
  <li>
    <span>{text}</span>
    {showActions && (
      <div className="actions">
        <button onClick={onEdit}>Edit</button>
        <button onClick={onDelete}>Delete</button>
      </div>
    )}
  </li>
);

// Column.js
const Column = ({ title, tasks, category, activeEditCategory, toggleEdit, onEditItem, onDeleteItem }) => {
  return (
    <div className="col">
      <div className="col-header">
        <h3>{title}</h3>
        <button onClick={() => toggleEdit(category)}>Edit List</button>
      </div>
      <ul>
        {/* Guard clause: Ensure tasks exists and is an array to prevent blank screen */}
        {tasks && tasks.map((task) => (
          <TaskItem 
            key={task.id} // CHANGED: Use the database ID, not the index
            text={task.name} // CHANGED: Access the .name property of the object
            showActions={activeEditCategory === category}
            onEdit={() => onEditItem(task)} // Send the whole task object to edit
            onDelete={() => onDeleteItem(task.id)} // Send the ID to delete
          />
        ))}
      </ul>
    </div>
  );
};

export default Column;