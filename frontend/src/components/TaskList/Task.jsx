import EditButton from "../buttons/editButton/EditButton";
import DeleteButton from "../buttons/deleteButton/DeleteButton";
import "./Task.css";

export default function Task({ task, onEdit, onDelete, onToggle }) {
  return (
    <div className="task-card">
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
            <select
              value={task.completed ? "completed" : "pending"}
              onChange={() => onToggle(task)}
              className="status-select"
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
            

            <p>priority: {task.priority} </p>
            {console.log(task.completed)}
            <p>Created At: {task.createdAt.split("-").reverse().join("/")}</p>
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
