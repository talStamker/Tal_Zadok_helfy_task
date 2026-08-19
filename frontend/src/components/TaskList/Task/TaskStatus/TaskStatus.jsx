import "./TaskStatus.css";

export default function TaskStatus({ completed, onChange }) {
  return (
    <select
      value={completed ? "completed" : "pending"}
      onChange={(e) => onChange(e.target.value == "completed")}
      className="task-status"
    >
      <option value="pending">Pending</option>
      <option value="completed">Completed</option>
    </select>
  );
}
