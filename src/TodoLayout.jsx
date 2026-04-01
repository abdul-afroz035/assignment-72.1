// TodoLayout components
import React, { useState } from 'react';

function TodoLayout() {
  const saveTodoArray = localStorage.getItem("my-Todo") || "[]";  //geting saved data
  const savedTodo = JSON.parse(saveTodoArray);


  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(savedTodo);
  const [formPage, setFormPage] = useState(false);

  const UpdateTodo = (newTodo) => {
    setTodos(newTodo);
    const todoString = JSON.stringify(newTodo);   //save data on locsl storage
    localStorage.setItem("my-Todo", todoString);

  };

  // Add task
  const handleSubmit = (e) => {
    e.preventDefault();         //prevent from reload when form submit     

    if (task.trim() === "") return;  //handle empty todo list

    const AddNewTodo = [
      ...todos,
      { id: todos.length, text: task, done: false }
    ]
    UpdateTodo(AddNewTodo);   //update todos

    setTask(""); // clear input
  };

  // Toggle checkbox
  const toggleTodo = (id) => {
    const updateToggle = (
      todos.map(item =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
    UpdateTodo(updateToggle);
  };


  // Delete task
  const deleteTodo = (id) => {
    setTodos(todos.filter(item => item.id !== id));
  };

  //spliting task
  const pending = (todos.filter(item => !item.done));
  const completed = (todos.filter(item => item.done));


  return (
    <div className=' bg-white p-2 rounded-lg shadow-sm mx-10 xl:max-w-6xl xl:mx-auto my-10'>
      <div className='font-bold text-3xl mb-10'>
        Things to get done
      </div>


      {pending.length > 0 && (
        <>

          <h1 className="text-lg font-semibold my-2">Things To do</h1>
          {/* LIST OF PENDING TASKS */}
          {pending.map(item => (
            <div key={item.id} className="flex items-center justify-between mb-1 max-w-xs">

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleTodo(item.id)}
                />
                {item.text}

              </label>

              <button
                onClick={() => deleteTodo(item.id)}
                className="text-red-500"
              >
                ✕
              </button>
            </div>
          ))}
        </>
      )}

      {formPage === false && (
        <>
          <button
            className="bg-yellow-400 p-2 rounded-2xl text-sm text-white font-semibold my-2"
            onClick={() => setFormPage(true)}
          >
            + Add a Todo </button>
        </>
      )}

      {/* FORM PAGE */}
      {formPage === true && (
        <form onSubmit={handleSubmit} className="flex flex-col sm:max-w-xs gap-2 my-4">
          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(event) => setTask(event.target.value)}
            className="border p-2 w-full rounded"
          />
          <div className='space-x-5'>
            <button
              className="bg-yellow-400 text-white px-3 py-1 rounded self-start border border-gray-300 hover:bg-yellow-600 cursor-pointer"
            >
              Save
            </button>

            <button
              className="bg-white text-black px-3 py-1 rounded self-start border border-gray-300 cursor-pointer"
              onClick={() => setFormPage(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* LIST OF COMPLETED TASKS */}
      {completed.length > 0 && (
        <>
          <h2>things done ✅ </h2>
          {completed.map(item => (
            <div key={item.id} className="flex items-center justify-between mb-1 max-w-xs">

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleTodo(item.id)}
                  className='accent-yellow-600 w-4 h-4 rounded-3xl'
                />
                <span className={item.done ? "line-through text-gray-400" : ""}>
                  {item.text}
                </span>


              </label>

              <button
                onClick={() => deleteTodo(item.id)}
                className="text-red-500"
              >
                ✕
              </button>
            </div>
          ))}

        </>
      )}

      <h1 className='text-xs text-slate-700 font-serif mx-10 mt-10 p-1'>DEVELOPED BY - ABDUL AFROZ</h1>

    </div>



  );
}

export default TodoLayout;