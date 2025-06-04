import { useState } from "react";
import { FaFloppyDisk } from "react-icons/fa6";

const EditTodo = ({ todo, handleSave }) => {
  const [editValue, setEditValue] = useState(todo.text);

  return (
    <div className="edit-todo-item">
      <input
        className="todo-text-input"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
      />
      <div className="todo-buttons">
        {/* <button
          className="complete-btn"
          onClick={() => handleComplete(todo.id)}
        >
          <FaCheck />
        </button> */}

        <button
          className="save-btn"
          onClick={() => handleSave(todo.id, editValue)}
        >
          <FaFloppyDisk />
        </button>
        {/* <button className="delete-btn" onClick={() => handleDelete(todo.id)}>
          <FaDeleteLeft />
        </button> */}
      </div>
    </div>
  );
};

export default EditTodo;
