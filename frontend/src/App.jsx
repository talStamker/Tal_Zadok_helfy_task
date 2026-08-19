import { useEffect, useState } from "react";

import { gettasks, createtask, updatetask, deletetask ,updatetaskforPatch} from "./api/TasksApi";

import TaskList from "./components/TaskList/TaskList";
import TaskSidebar from "./components/TaskSidebar/TaskSidebar";
import AddTaskModal from "./components/TaskModal/AddTaskModal/AddTaskModal";
import EditTaskModal from "./components/TaskModal/EditTaskModal/EditTaskModal";

import "./App.css";

function App() {
  // All tasks displayed on the screen
  const [tasks, settasks] = useState([]);

  // Search + filter
  const [filters, setFilters] = useState({
    search: "",
    status: "",
  });

  // Add modal
  const [showAddModal, setShowAddModal] = useState(false);

  // Edit modal
  const [showEditModal, setShowEditModal] = useState(false);

  // task currently being edited
  const [selectedtask, setSelectedtask] = useState(null);

  // Error message
  const [error, setError] = useState("");

  // loading massage
  const [loading, setLoading] = useState(false)

  // =========================
  // GET tasks
  // =========================

  useEffect(() => {
    loadtasks();
  }, [filters]);

  async function loadtasks() {
    try {
      setError("");
      setLoading(true)
      const data = await gettasks(filters.search, filters.status);

      settasks(data);
    } catch (error) {
      console.error(error);

      setError("Failed to load tasks");
    } finally {
      setLoading(false)
    }
  }

  // =========================
  // ADD
  // =========================

  function openAddModal() {
    setShowAddModal(true);
  }

  function closeAddModal() {
    setShowAddModal(false);
  }

  async function handleAddtask(newtask) {
    try {
      setError("");

      await createtask(newtask);

      setShowAddModal(false);

      // Load the list again with the current search/filter
      await loadtasks();
    } catch (error) {
      console.error(error);

      setError("Failed to add task");
    }
  }

  // =========================
  // EDIT
  // =========================

  function openEditModal(task) {
    setSelectedtask(task);

    setShowEditModal(true);
  }

  function closeEditModal() {
    setShowEditModal(false);

    setSelectedtask(null);
  }

  async function handleEdittask(updatedtask) {
    try {
      setError("");

      await updatetask(selectedtask.id, updatedtask);

      setShowEditModal(false);

      setSelectedtask(null);

      // Load updated list
      await loadtasks();
    } catch (error) {
      console.error(error);

      setError("Failed to update task");
    }
  }

  // =========================
  // DELETE
  // =========================

  async function handleDeletetask(id) {
    try {
      setError("");

      await deletetask(id);

      // Remove it immediately from the displayed list
      settasks((currenttasks) => currenttasks.filter((task) => task.id !== id));
    } catch (error) {
      console.error(error);

      setError("Failed to delete task");
    }
  }
    // =========================
  // PATCH
  // =========================
  const handleToggle = async (task) => {
    try {
      await updatetaskforPatch(task.id, {
        completed: !task.completed,
      });
      await loadtasks();
    } catch (error) {
      console.error(error);
    }
  };
  // =========================
  // RENDER
  // =========================

  return (
    <div className="app">
      <TaskSidebar onFilterChange={setFilters} />

      <main className="main-content">
        <TaskList
          tasks={tasks}
          onAdd={openAddModal}
          onEdit={openEditModal}
          onDelete={handleDeletetask}
          isError={error}
          onToggle = {handleToggle}
          loading = {loading}
        />
      </main>

      {/* </div>  */}

      {showAddModal && (
        <AddTaskModal onClose={closeAddModal} onAdd={handleAddtask} />
      )}

      {showEditModal && selectedtask && (
        <EditTaskModal
          task={selectedtask}
          onClose={closeEditModal}
          onEdit={handleEdittask}
        />
      )}
    </div>
  );
}

export default App;
