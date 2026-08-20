import { useState } from "react";
import "./TaskSidebar.css";
import TaskSearch from "./TaskSearch/TaskSearch";
import TaskFilter from "./TaskFilter/TaskFilter";

export default function TaskSidebar({ onFilterChange }) {
  //search context
  const [search, setSearch] = useState("");
  // status value
  const [status, setStatus] = useState("");
  // sort category
  const [sort, setSort] = useState("");

  // on search
  const handleSearchChange = (value) => {
    setSearch(value);
    onFilterChange({
      search: value,
      status: status,
      sort: sort,
    });
  };

  // on status changes
  const handleStatusChange = (value) => {
    setStatus(value);

    onFilterChange({
      search: search,
      status: value,
      sort: sort,
    });
  };

  // on sort
  const handleSortChange = (value) => {
    setSort(value);

    onFilterChange({
      search: search,
      status: status,
      sort: value,
    });
  };
  
  // clear the filter
  const clearFilters = () => {
    setSearch("");
    setStatus("");
    setSort("")

    onFilterChange({
      search: "",
      status: "",
      sort: ""
    });
  };

  return (
    <aside className="task-sidebar">
      <h3>Filters</h3>
      <div className="sidebar-section">
        <TaskSearch value={search} onChange={handleSearchChange} />
      </div>
      <div className="sidebar-section">
        <TaskFilter
          id="status-filter"
          label="Status"
          value={status}
          onChange={handleStatusChange}
          options={[
            { value: "", label: "All" },
            { value: "true", label: "Completed" },
            { value: "false", label: "Pending" },
          ]}
        />
      </div>
      <div className="sidebar-section">
        <TaskFilter
          id="sort-filter"
          label="Sort by"
          value={sort}
          onChange={handleSortChange}
          options={[
            { value: "", label: "Default" },
            { value: "date", label: "Date" },
            { value: "priority", label: "Priority" },
            { value: "title", label: "Title" },
          ]}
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
