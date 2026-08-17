import "./tasksearch.css";

export default function tasksearch({ value, onChange }) {
    return (
        <div className="task-search">
            <i className="bi bi-search"></i>

            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search tasks..."
            />
        </div>
    );
}