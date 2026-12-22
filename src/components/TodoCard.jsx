import { useState } from 'react';

const TodoCard=({todo,updateTodoStatus,deleteTodo,editTodo})=>{

  const [isEdit, setIsEdit]=useState(false);
  const [todoName, setTodoName]=useState(todo.todoName);
  const [todoDesc, setTodoDesc]=useState(todo.todoDesc);

  const handleUpdate=()=>{
    if(todoName.trim()==='' || todoDesc.trim()===''){
      alert('Please fill in all fields');
      return;
    }
    editTodo(todoName, todoDesc, todo.id);
    setIsEdit(false);
  };

  return(
    <div className="todo-card">
      <div className="card-top">

        {isEdit ? (
            <input type="text" value={todoName} onChange={(e) => setTodoName(e.target.value)}/>
        ) : (<h3>{todo.todoName}</h3>)}

        <span className="task-dot">●</span>
      </div>

      {isEdit ? (
        <textarea value={todoDesc} onChange={(e) => setTodoDesc(e.target.value)}/>
      ) : (<p className="task-description">{todo.todoDesc}</p>)}

      <div className="card-divider"></div>
      <div className="card-status">

        <label>Status</label>

        <select value={todo.status}
          onChange={(e)=>updateTodoStatus(e.target.value, todo.id)}
          className={todo.status === 'Completed' ? 'completed': 'not-completed'}>
          <option value="Completed">Completed</option>
          <option value="Not Completed">Not Completed</option>
        </select>
      </div>

      <div className="card-actions">
        {isEdit ? (
          <button className="save-btn" onClick={handleUpdate}>
            Save Changes
          </button>
        ) : (
            
          <button className="edit-btn" onClick={() => setIsEdit(true)}>
            Edit
          </button>
        )}

        <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};
export default TodoCard;
