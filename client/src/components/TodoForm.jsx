import React, { useEffect, useState } from "react";

const TodoForm = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [editTodo, setEditTodo] = useState("");
  const [editTodoId, setEditTodoId] = useState(null);
  console.log(todos);

  async function submitHanlder(e) {
    try {
      e.preventDefault();
      const res = await fetch("http://localhost:3000/api/v1/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const newTodo = await res.json();

      if (!res.ok) {
        setError(newTodo.message);
        return;
      }
      setTodos((prev) => [...prev, newTodo]);
      setText("");
    } catch (error) {
      setError("Network error.Please try again");
      console.log(error);
    }
  }
  useEffect(() => {
    async function getAllTodos() {
      try {
        const res = await fetch(`http://localhost:3000/api/v1/todos`);
        const allTodos = await res.json();
        setTodos(allTodos);
      } catch (error) {
        console.log(error);
      }
    }
    getAllTodos();
  }, []);

  async function deleteHandler(id) {
    try {
      await fetch(`http://localhost:3000/api/v1/todos/${id}`, {
        method: "DELETE",
      });

      const removeItems = todos.filter((todo) => todo._id !== id);
      setTodos(removeItems);
    } catch (error) {
      setError(error);
      console.log(error.message);
    }
  }

  async function completeHandler(id) {
    try {
      const res = await fetch(`http://localhost:3000/api/v1/todos/${id}`, {
        method: "PATCH",
      });

      const toggleTodo = res.json();
      setTodos((prev) =>
        prev.map((todo) => (todo._id === id ? toggleTodo : todo)),
      );
    } catch (error) {
      console.log(error);
    }
  }

  function editHandler(id, text) {
    setEditTodoId(id);
    setEditTodo(text);
  }

  async function saveEditHandler(id) {
    try {
      const res = await fetch(`http://localhost:3000/api/v1/todos/${id}/edit`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: editTodo }),
      });

      const editedTodo = await res.json();
      setTodos((prev) =>
        prev.map((todo) => (todo._id === id ? editedTodo : todo)),
      );

      setEditTodoId(null);
      setEditTodo("");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <form onSubmit={submitHanlder}>
        <input
          type="text"
          value={text}
          placeholder="Enter Items"
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <div>
        <ul>
          {todos.map((todo) => (
            <div key={todo._id}>
              <li>
                {editTodoId === todo._id ? (
                  <input
                    type="text"
                    value={editTodo}
                    onChange={(e) => setEditTodo(e.target.value)}
                  />
                ) : (
                  todo.text
                )}
              </li>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => completeHandler(todo._id)}
              />
              <button onClick={() => deleteHandler(todo._id)}>X</button>
              {editTodoId === todo._id ? (
                <button onClick={() => saveEditHandler(todo._id)}>Save</button>
              ) : (
                <button onClick={() => editHandler(todo._id, todo.text)}>
                  Edit
                </button>
              )}
            </div>
          ))}
        </ul>
        <h3>{error && <p>{error.message}</p>}</h3>
      </div>
    </>
  );
};

export default TodoForm;
