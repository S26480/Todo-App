import TodoCard from './TodoCard';

const Main=({todos,updateTodoStatus,deleteTodo,editTodo,setFilter,filter})=>{

  return(
    <div className="main">

      <div className="tasks-heading">
        <div>
          <h2>My Tasks</h2>
          <p>Here are your tasks for the day.</p>
        </div>

        <div className="task-count">
          <span>{todos.length}</span>
          <p>Tasks</p>
        </div>
      </div>

      <div className="filter-section">
        <label htmlFor="statusFilter">Filter by status</label>

        <select
          id="statusFilter" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Tasks</option>
          <option value="Completed">Completed</option>
          <option value="Not Completed">Not Completed</option>
        </select>
      </div>

      {todos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">✓</div>
          <h3>No tasks found</h3>
          <p>Your task list is empty. Add a new task to get started!</p>
        </div>
      ) : (

        <div className="todo-container">

          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              updateTodoStatus={updateTodoStatus}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
            />
          ))}
        </div>
      )}
    </div>
  );
};
export default Main;
