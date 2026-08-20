import "./TaskFilter.css";

export default function TaskFilter({ id,label, value, onChange, options }) {
  return (
    <div className="task-filter">
      <label htmlFor="status-filter">{label}</label>
      <select
        id= {id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
