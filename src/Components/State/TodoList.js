
import React, {useState} from 'react'
import './TodoList.css'
function TodoList() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const addTodo=()=>{
        if(inputValue.trim() !== ""){
            setTodos([...todos, inputValue]);
            setInputValue("");
        }
    }
  return (
    <div className='todolist'>
        <h2>Todo List</h2>
        <div>
            <input type="text" placeholder='Enter todo item' value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
            <button onClick={addTodo}>Add Item</button>
        </div>
        <ul>
            {todos.map((todo, index) => (
                <li key={index}>{todo}</li>
            ))}
        </ul>

    </div>
  )
}
export default TodoList
