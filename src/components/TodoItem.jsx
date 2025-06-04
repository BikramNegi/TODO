import { FaDeleteLeft, FaPen, FaCheck } from "react-icons/fa6";

const TodoItem = ({ todo, handleDelete, handleComplete, handleEdit }) => {
  return (
    <div className="todo-item">
      <p className={`todo-text ${todo.completed ? "todo-complete" : ""}`}>
        {todo.text}
      </p>
      <div className="todo-buttons">
        <button
          disabled={todo.completed}
          className="complete-btn"
          onClick={() => handleComplete(todo.id)}
        >
          <FaCheck />
        </button>

        <button className="edit-btn" onClick={() => handleEdit(todo.id)}>
          <FaPen />
        </button>
        <button className="delete-btn" onClick={() => handleDelete(todo.id)}>
          <FaDeleteLeft />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
