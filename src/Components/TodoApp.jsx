import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]); // state for todo list
  const [inputValue, setInputValue] = useState(""); // state for input

  // function to add a new todo
  const addTodo = () => {
    if (inputValue.trim() === "") return; // prevent empty todos
    setTodos([...todos, inputValue]); // add new todo
    setInputValue(""); // clear input field
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>

      {/* Input box */}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter a task..."
      />
      <button onClick={addTodo}>Add</button>

      {/* Display todos */}
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
