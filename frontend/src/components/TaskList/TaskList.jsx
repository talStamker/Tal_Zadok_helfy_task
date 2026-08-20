import { useEffect, useRef, useState } from "react";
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
  onReorderTasks,
}) {
  //scroll tasks
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (
      !container ||
      !Array.isArray(tasks) ||
      tasks.length <= 1 ||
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

  const [draggedTaskId, setDraggedTaskId] = useState(null);

  const handleDragStart = (taskId) => {
    setDraggedTaskId(taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (targetTaskId) => {
    if (draggedTaskId === targetTaskId) {
      return;
    }

    const draggedIndex = tasks.findIndex((task) => task.id === draggedTaskId);

    const targetIndex = tasks.findIndex((task) => task.id === targetTaskId);

    const newTasks = [...tasks];

    const [draggedTask] = newTasks.splice(draggedIndex, 1);

    newTasks.splice(targetIndex, 0, draggedTask);

    onReorderTasks(newTasks);
    setDraggedTaskId(null);
  };
  const duplicatedTasks = tasks.length > 1 ? [...tasks, ...tasks] : tasks;
  //content if-s
  let content;
  if (loading) {
    content = <div>Loading tasks...</div>;
  } else if (isError) {
    content = <h3>{isError}</h3>;
  } else if (Array.isArray(tasks) && tasks.length > 0) {
    content = duplicatedTasks.map((task, index) => (
      <Task
        key={`${task.id}-${index}`}
        task={task}
        onEdit={onEdit}
        onDelete={onDelete}
        onToggle={onToggle}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      />
    ));
  } else {
    content = <h3>No tasks</h3>;
  }

  return (
    <section className="task-list-section">
      <div className="task-list-container">
        <div>
          <h2>Tasks</h2>
          <AddButton onClick={onAdd} />
        </div>
        <div className="task-list-scroll" ref={scrollRef}>
          {content}
        </div>
      </div>
    </section>
  );
}
