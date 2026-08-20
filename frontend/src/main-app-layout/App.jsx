import { useEffect, useState } from "react";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskforPatch,
} from "../services/TasksApi";

import TaskList from "../components/TaskList/TaskList";
import TaskSidebar from "../components/TaskSidebar/TaskSidebar";
import AddTaskModal from "../components/TaskModal/AddTaskModal/AddTaskModal";
import EditTaskModal from "../components/TaskModal/EditTaskModal/EditTaskModal";

import "./App.css";

function App() {
  // All tasks displayed on the screen
  const [tasks, setTasks] = useState([]);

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
  const [selectedtask, setSelectedTask] = useState(null);

  // Error message
  const [error, setError] = useState("");

  // loading massage
  const [loading, setLoading] = useState(false);

  // =========================
  // GET tasks
  // =========================

  useEffect(() => {
    loadTasks();
  }, [filters]);

  async function loadTasks() {
    try {
      setError("");
      setLoading(true);
      const data = await getTasks(filters.search, filters.status, filters.sort);
      setTasks(data);
    } catch (error) {
      console.error(error);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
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

  async function handleAddTask(newtask) {
    try {
      setError("");
      await createTask(newtask);
      setShowAddModal(false);
      await loadTasks();
    } catch (error) {
      console.error(error);
      setError("Failed to add task");
    }
  }

  // =========================
  // EDIT
  // =========================

  function openEditModal(task) {
    setSelectedTask(task);
    setShowEditModal(true);
  }

  function closeEditModal() {
    setShowEditModal(false);
    setSelectedTask(null);
  }

  async function handleEditTask(updatedtask) {
    try {
      setError("");
      await updateTask(selectedtask.id, updatedtask);
      setShowEditModal(false);
      setSelectedTask(null);
      await loadTasks();
    } catch (error) {
      console.error(error);

      setError("Failed to update task");
    }
  }

  // =========================
  // DELETE
  // =========================

  async function handleDeleteTask(id) {
    try {
      setError("");
      await deleteTask(id);
      setTasks((currenttasks) => currenttasks.filter((task) => task.id !== id));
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
      await updateTaskforPatch(task.id, {
        completed: !task.completed,
      });
      await loadTasks();
    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // ReorderTasks
  // =========================

  const handleReorderTasks = (newTasks) => {
    setTasks(newTasks);
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div className="app">
      <TaskSidebar
        onFilterChange={setFilters}
      />
      <main className="main-content">
        <TaskList
          tasks={tasks}
          onAdd={openAddModal}
          onEdit={openEditModal}
          onDelete={handleDeleteTask}
          isError={error}
          onToggle={handleToggle}
          loading={loading}
          onReorderTasks={handleReorderTasks}
        />
      </main>
      {showAddModal && (
        <AddTaskModal onClose={closeAddModal} onAdd={handleAddTask} />
      )}
      {showEditModal && selectedtask && (
        <EditTaskModal
          task={selectedtask}
          onClose={closeEditModal}
          onEdit={handleEditTask}
        />
      )}
    </div>
  );
}

export default App;
