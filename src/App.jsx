
import { useReducer, useEffect, useState } from "react";
import "./App.css";

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "TOGGLE":
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, done: !todo.done }
          : todo
      );

    case "DELETE":
      return state.filter(todo =>
        todo.id !== action.payload
      );

    case "EDIT":
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );

    case "CLEAR_DONE":
      return state.filter(todo => !todo.done);

    default:
      return state;
  }
}

function init() {
  try {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch (error) {
    return [];
  }
}

function App() {
  const [todos, dispatch] = useReducer(
    todoReducer,
    [],
    init
  );

  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // 5. Add Todo
  function handleAdd(e) {
    e.preventDefault();

    if (!text.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      done: false,
      createdAt: new Date().toISOString()
    };

    dispatch({
      type: "ADD",
      payload: newTodo
    });

    setText("");
  }

  function handleEdit(todo) {
    setEditId(todo.id);
    setEditText(todo.text);
  }

  function saveEdit(id) {
    if (!editText.trim()) return;

    dispatch({
      type: "EDIT",
      payload: {
        id: id,
        text: editText.trim()
      }
    });

    setEditId(null);
    setEditText("");
  }

  function cancelEdit() {
    setEditId(null);
    setEditText("");
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "Active") return !todo.done;
    if (filter === "Completed") return todo.done;
    return true;
  });

  const remaining = todos.filter(todo => !todo.done).length;

  return (
    <div>
      <h1>My Todo App</h1>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Enter your todo"
          value={text}
          onChange={e => setText(e.target.value)}
        />

        <button type="submit">Add Todo</button>
      </form>

      <h2>My Tasks</h2>

      <div className="filter-buttons">
        <button
          className={filter === "All" ? "active" : ""}
          onClick={() => setFilter("All")}
        >
          All
        </button>

        <button
          className={filter === "Active" ? "active" : ""}
          onClick={() => setFilter("Active")}
        >
          Active
        </button>

        <button
          className={filter === "Completed" ? "active" : ""}
          onClick={() => setFilter("Completed")}
        >
          Completed
        </button>
      </div>


      <p>
        {remaining} {remaining === 1 ? "item" : "items"} left
      </p>

      {filteredTodos.length === 0 ? (
        <p className="empty-message">
          {todos.length === 0
            ? "No tasks yet. Add your first todo!"
            : "No todos found in this filter."}
        </p>
      ) : (
        filteredTodos.map(todo => (
          <div className="todo-item" key={todo.id}>
            {editId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter") saveEdit(todo.id);
                    if (e.key === "Escape") cancelEdit();
                  }}
                  autoFocus
                />

                <button onClick={() => saveEdit(todo.id)}>
                  Save
                </button>

                <button onClick={cancelEdit}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span
                  onDoubleClick={() => handleEdit(todo)}
                  className={todo.done ? "completed" : ""}
                >
                  {todo.text}
                </span>

                <button
                  onClick={() =>
                    dispatch({
                      type: "TOGGLE",
                      payload: todo.id
                    })
                  }
                >
                  {todo.done ? "Undo" : "Complete"}
                </button>

                <button onClick={() => handleEdit(todo)}>
                  Edit
                </button>

                <button
                  onClick={() =>
                    dispatch({
                      type: "DELETE",
                      payload: todo.id
                    })
                  }
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))
      )}

      <button
        onClick={() => dispatch({ type: "CLEAR_DONE" })}
      >
        Clear Completed
      </button>
    </div>
  );
}

export default App;
