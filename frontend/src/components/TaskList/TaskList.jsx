import React from "react";
import "./taskList.css";
import Task from "./task";
import AddButton from "../buttons/addButton/AddButton";

export default function TaskList({ tasks, onAdd, onEdit, onDelete, isError,onToggle }) {
  if (isError) {
    return <div>{isError}</div>;
  }
  const handleScroll = (e) => {
    const container = e.currentTarget;
    if (container.scrollTop  + container.clientHeight >= container.scrollHeight - 10){
      container.scrollTop = 0
    }
  }


  return (
    <section className="task-list-section">
      <div className="task-list-container">
        <div>
          <h2>tasks</h2>

          <AddButton onClick={onAdd} />
        </div>
        <div className="task-list-scroll" onScroll={handleScroll}>
          {Array.isArray(tasks) && tasks.length > 0 ? (
            tasks.map((task) => (
              <Task
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete},
                onToggle={onToggle}
              />
            ))
          ) : (
            <h3>No tasks</h3>
          )}
        </div>
      </div>
    </section>
  );
}
