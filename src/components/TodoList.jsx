import TodoItem from "./TodoItem";
import EditTodo from "./EditTodo";

const TodoList = ({ todos, setTodos }) => {
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleComplete = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      })
    );
  };

  const handleEdit = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isEditing: !todo.isEditing };
        }
        return todo;
      })
    );
  };

  const handleSave = (id, newText) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            text: newText,
            isEditing: false,
            completed: false,
          };
        }
        return todo;
      })
    );
  };

  return (
    todos && (
      <div className="todo-list">
        {todos.map((todo) =>
          todo.isEditing ? (
            <EditTodo todo={todo} key={todo.id} handleSave={handleSave} />
          ) : (
            <TodoItem
              todo={todo}
              key={todo.id}
              handleDelete={handleDelete}
              handleComplete={handleComplete}
              handleEdit={handleEdit}
            />
          )
        )}
      </div>
    )
  );
};

export default TodoList;
