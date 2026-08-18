"use client";
import { useState } from "react";

const Page = () => {
  const [InputValue, setInputValue] = useState("");
  const [Todo, setTodo] = useState([]);

  const InputValueUtga = (event) => {
    setInputValue(event.target.value);
  };

  const Search = () => {
    const newTodo = {
      id: Date.now(),
      value: InputValue,
      isDone: false,
    };
    setTodo([...Todo, newTodo]);
  };
  console.log(Todo);

  const deleteTodo = (TodoId) => {
    const newTodos = Todo.filter((todo, index) => {
      return todo.id !== TodoId;
    });
    setTodo(newTodos);
  };

  const doneTodo = (TodoDone) => {
    const DoneTodo = Todo.map((todo, index) => {
      if (todo.id === TodoDone) {
        return { ...todo, isDone: true };
      } else {
        return todo;
      }
    });
    setTodo(DoneTodo);
  };

  return (
    <div >
      <div style={{display:"flex", alignItems: "center", justifyContent:"center"}}>
         <input
            placeholder="search"
            onChange={InputValueUtga}
            value={InputValue}
          />
          <button onClick={() => Search()}>search</button>
      </div>


      <div style={{display:"flex", justifyContent: "center"}}>
        {Todo.map((Todo, index) => {
          return (
            <div key={Todo.id}  style={{color: Todo.isDone ? "green": "red" ,display:"flex", gap: "10px", paddingTop: "10px"}} >
                <div >
                  {Todo.value}
                </div>
                <button onClick={() => doneTodo(Todo.id)}>Done</button>
                <button onClick={() => deleteTodo(Todo.id)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Page;
