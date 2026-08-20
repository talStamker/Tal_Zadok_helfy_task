import EditButton from "../../Buttons/EditButton/EditButton";
import DeleteButton from "../../Buttons/DeleteButton/DeleteButton";
import "./Task.css";
import TaskStatus from "./TaskStatus/TaskStatus";

export default function Task({
  task,
  onEdit,
  onDelete,
  onToggle,
  onDragStart,
  onDragOver,
  onDrop,
}) {
  return (
    <div
      className={`task-card task-${task.priority}`}
      draggable={true}
      onDragStart={() => onDragStart(task.id)}
      onDragOver={onDragOver}
      onDrop={() => onDrop(task.id)}
    >
      <div className="task-info">
        <h3>{task.title}</h3>
        <div className="container">
          <p>Description: </p>
          <textarea
            className="text-box"
            value={task.description}
            readOnly
          ></textarea>
          <div>
            <TaskStatus
              completed={task.completed}
              onChange={() => onToggle(task)}
            ></TaskStatus>
            <p>priority: {task.priority} </p>
            <p>Created At: {task.createdAt.split("-").reverse().join("/")}</p>
            <p>Due Date: {task.dueDate.split("-").reverse().join("/")}</p>
          </div>
        </div>
      </div>
      <div className="task-actions">
        <EditButton onClick={() => onEdit(task)} />
        <DeleteButton handleDelete={() => onDelete(task.id)} />
      </div>
    </div>
  );
}
