import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, removeTodo } from "../redux/todoSlice";

function Home() {
  const [input, setInput] = useState("");
  const todos = useSelector(state => state.todos.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if(input.trim() === "") return;
    dispatch(addTodo({ id: Date.now(), text: input }));
    setInput("");
  };

  return (
    <div>
      <h2>Todo App</h2>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        className="form-control mb-2"
        placeholder="Add todo" 
      />
      <button className="btn btn-primary mb-3" onClick={handleAdd}>Add</button>
      <ul className="list-group">
        {todos.map(todo => (
          <li key={todo.id} className="list-group-item d-flex justify-content-between">
            {todo.text} 
            <button className="btn btn-danger btn-sm" onClick={() => dispatch(removeTodo(todo.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;