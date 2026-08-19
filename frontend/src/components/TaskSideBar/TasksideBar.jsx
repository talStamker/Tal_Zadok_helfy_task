import { useState } from "react";
import "./TaskSidebar.css";
import TaskSearch from "./TaskSearch/TaskSearch";
import TaskFilter from "./TaskFilter/TaskFilter";

export default function TaskSidebar({ onFilterChange }) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    const handleSearchChange = (value) => {
        setSearch(value);

        onFilterChange({
            search: value,
            status: status
        });
    };

    const handleStatusChange = (value) => {
        setStatus(value);

        onFilterChange({
            search: search,
            status: value
        });
    };

    const clearFilters = () => {
        setSearch("");
        setStatus("");

        onFilterChange({
            search: "",
            status: ""
        });
    };

    return (
        <aside className="task-sidebar">

            <h3>Filters</h3>

            <div className="sidebar-section">
                <TaskSearch
                    value={search}
                    onChange={handleSearchChange}
                />
            </div>

            <div className="sidebar-section">
                <TaskFilter
                    value={status}
                    onChange={handleStatusChange}
                />
            </div>

            <button
                type="button"
                className="clear-filters-button"
                onClick={clearFilters}
            >
                Clear Filters
            </button>

        </aside>
    );
}