import "./taskFilter.css";

export default function taskFilter({ value, onChange }) {
    return (
        <div className="task-filter">
            <label htmlFor="status-filter">Status</label>

            <select
                id="status-filter"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="">All</option>
                <option value="true">Completed</option>
                <option value="false">Pending</option>
            </select>
        </div>
    );
}