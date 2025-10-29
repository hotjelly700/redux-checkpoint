import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/todoSlice';

const Task = ({ id, description, isDone }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(description);
  const dispatch = useDispatch();

  const handleEdit = () => {
    if (isEditing && editedDescription.trim()) {
      dispatch(editTask({ id, description: editedDescription }));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="task">
      <input
        type="checkbox"
        checked={isDone}
        onChange={() => dispatch(toggleTask(id))}
      />
      {isEditing ? (
        <input
          type="text"
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
        />
      ) : (
        <span style={{ textDecoration: isDone ? 'line-through' : 'none' }}>
          {description}
        </span>
      )}
      <button onClick={handleEdit}>
        {isEditing ? 'Save' : 'Edit'}
      </button>
    </div>
  );
};

export default Task;