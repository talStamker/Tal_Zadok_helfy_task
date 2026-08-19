import { useState } from "react";
import "./TaskModal.css";
import TaskStatus from "../TaskList/Task/TaskStatus/TaskStatus";
export default function TaskModal({ mode, task, onClose, onSubmit }) {
  //title task
  const [title, setTitle] = useState(task?.title || "");
  // discription task
  const [description, setDescription] = useState(task?.description || "");
  //priority task
  const [priority, setPriority] = useState(task?.priority ?? "low");
  // status task
  const [completed, setCompleted] = useState(task?.completed ?? false);
  //edit and add indicator
  const isEdit = mode === "edit";
  // error text
  const [error, setError] = useState("");
  // on submit
  const handleSubmit = () => {
    if (!title.trim()) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      completed,
    };
    onSubmit(taskData);
  };

  return (
    <div className="modal-overlay">
      <div className="task-modal">
        <div className="modal-header">
          <h2>{isEdit ? "Edit task" : "Add task"}</h2>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
            />
            {error && <p className="error-message">{error}</p>}
          </div>
          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
            />
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
          </div>
          {isEdit && (
            <div className="form-group">
              <label>Completed</label>
              <TaskStatus
                completed={completed}
                onChange={(value) => setCompleted(value)}
              ></TaskStatus>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button
            type="button"
            className="modal-button close-button"
            onClick={onClose}
          >
            Close
          </button>
          <button
            type="button"
            className={`modal-button ${
              isEdit ? "edit-modal-button" : "add-modal-button"
            }`}
            onClick={handleSubmit}
          >
            {isEdit ? "Edit" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
