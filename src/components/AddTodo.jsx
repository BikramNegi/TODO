import { useState } from "react";

const AddTodo = ({ setTodos }) => {
  const [newTodo, setNewTodo] = useState("");

  const handleNewTodo = (e) => {
    setNewTodo(e.target.value);
  };

  const handleAddTodo = () => {
    const newTodoItem = {
      text: newTodo,
      completed: false,
      isEditing: false,
      id: Date.now(),
    };
    setTodos((prev) => [...prev, newTodoItem]);
    setNewTodo("");
  };

  return (
    <div className="add-todo">
      <input
        type="text"
        placeholder="Enter a new todo"
        value={newTodo}
        onChange={handleNewTodo}
      />
      <button onClick={handleAddTodo}>Add</button>
    </div>
  );
};

export default AddTodo;
