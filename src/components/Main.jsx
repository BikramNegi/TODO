import { useState } from "react";
import AddTodo from "./AddTodo";
import TodoList from "./TodoList";

const Main = () => {
  const [todos, setTodos] = useState([]);
  console.log(todos);
  return (
    <main>
      <AddTodo setTodos={setTodos} />
      <TodoList todos={todos} setTodos={setTodos} />
    </main>
  );
};

export default Main;
