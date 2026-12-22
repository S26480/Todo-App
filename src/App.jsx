import { useState } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import './App.css';

const App=()=>{
  const [todos, setTodos]=useState([]);
  const [filter, setFilter]=useState('all');

  const addTodo=(name, desc) => {
    setTodos([...todos,
      {id:Date.now(), todoName:name, todoDesc:desc, status:'Not Completed'
      }
    ]);
  };

  const updateTodoStatus=(todoStatus, todoId)=>{
    setTodos(todos.map((todo)=>todo.id === todoId ? { ...todo, status: todoStatus }: todo));
  };

  const deleteTodo=(todoId)=>{
    setTodos(todos.filter((todo)=>todo.id !== todoId));
  };

  const editTodo=(newName, newDesc, todoId)=>{
    setTodos(todos.map((todo)=>todo.id===todoId ? {...todo,todoName:newName,todoDesc:newDesc} : todo));
  };

  const filteredTodos=todos.filter((todo)=>{
    if(filter === 'all') return true;
    return todo.status === filter;
  });

  return(
    <div className="dashboard">

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">T</span>
          <h2>TaskFlow</h2>
        </div>

        <div className="sidebar-content">
          <p className="sidebar-label">WORKSPACE</p>
          <h3>My Tasks</h3>
          <p>Manage your daily activities in one place.</p>
        </div>

        <div className="sidebar-footer">
          <p>Stay focused. Get things done.</p>
        </div>
      </aside>

      <main className="dashboard-content">

        <div className="top-bar">
          <div>
            <h1>Task Manager</h1>
            <p>Plan your day and keep track of your progress.</p>
          </div>
        </div>

        <div className="dashboard-layout">

          <section className="create-section">
            <Header addTodo={addTodo} />
          </section>

          <section className="tasks-section">
            <Main
              todos={filteredTodos}
              updateTodoStatus={updateTodoStatus}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
              setFilter={setFilter}
              filter={filter}
            />
          </section>

        </div>
      </main>

    </div>
  );
};
export default App;
