import { useEffect, useRef } from "react";
import "./TaskList.css";
import Task from "./Task/Task";
import AddButton from "../Buttons/AddButton/AddButton";

export default function TaskList({
  tasks,
  onAdd,
  onEdit,
  onDelete,
  isError,
  onToggle,
  loading,
}) {
  const scrollRef = useRef(null);
  useEffect(() => {
    const container = scrollRef.current;

    if (
      !container ||
      !Array.isArray(tasks) ||
      tasks.length === 0 ||
      loading ||
      isError
    ) {
      return;
    }

    let animationId;
    let lastTime = 0;
    const scroll = (time) => {
      if (lastTime === 0) {
        lastTime = time;
      }
      const deltaTime = time - lastTime;
      if (deltaTime >= 50) {
        container.scrollTop += 1;
        lastTime = time;
      }
      if (container.scrollTop >= container.scrollHeight / 2) {
        container.scrollTop = 0;
      }
      animationId = requestAnimationFrame(scroll);
    };
    animationId = requestAnimationFrame(scroll);
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [tasks, loading, isError]);
  const duplicatedTasks = [...tasks, ...tasks];
  return (
    <section className="task-list-section">
      <div className="task-list-container">
        <div>
          <h2>Tasks</h2>

          <AddButton onClick={onAdd} />
        </div>
        <div className="task-list-scroll" ref={scrollRef}>
          {loading ? (
            <div>Loading tasks...</div>
          ) : isError ? (
            <h3>{isError}</h3>
          ) : Array.isArray(tasks) && tasks.length > 0 ? (
            duplicatedTasks.map((task, index) => (
              <Task
                key={`${task.id}-${index}`}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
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
