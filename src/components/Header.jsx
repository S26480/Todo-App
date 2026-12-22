import { useState } from 'react';

const Header=({ addTodo })=>{
  const [todoName, setTodoName]=useState('');
  const [todoDesc, setTodoDesc]=useState('');

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(todoName.trim()==='' || todoDesc.trim()===''){
      alert('Please fill in all fields');
      return;
    }

    addTodo(todoName,todoDesc);

    setTodoName('');
    setTodoDesc('');
  };

  return (
    <div className="create-card">

      <div className="create-heading">
        <span className="create-icon">+</span>
        <div>
          <h2>Create a task</h2>
          <p>Add something to your list.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="input-group">
          <label htmlFor="todoName">Task name</label>
          <input
            id="todoName"
            type="text"
            placeholder="Task Name"
            value={todoName}
            onChange={(e)=>setTodoName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="todoDesc">Description</label>
          <textarea
            id="todoDesc"
            placeholder="Task Description"
            rows="5"
            value={todoDesc}
            onChange={(e) => setTodoDesc(e.target.value)}
          />
        </div>

        <button type="submit" className="add-btn">
          + Add Task
        </button>

      </form>
    </div>
  );
};
export default Header;
