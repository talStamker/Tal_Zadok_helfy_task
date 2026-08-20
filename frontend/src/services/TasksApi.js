// =========================
// GET /api/tasks
// =========================

async function getTasks(search = "", status = "", sort = "") {
  try {
    const params = new URLSearchParams();
    if (search) {
      params.append("search", search);
    }
    if (status) {
      params.append("status", status);
    }
    if (sort) {
      params.append("sort", sort);
    }
    const response = await fetch(
      `http://localhost:4000/api/tasks?${params.toString()}`,
    );
    if (!response.ok) {
      throw new Error("Request failed");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}

// =========================
// GET /api/tasks/:id
// =========================

async function getTask(id) {
  try {
    const response = await fetch(`http://localhost:4000/api/tasks/${id}`);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// =========================
// POST   /api/tasks
// =========================

async function createTask(task) {
  try {
    const response = await fetch("http://localhost:4000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// =========================
// PUT   /api/tasks/:id
// =========================

async function updateTask(id, task) {
  try {
    const response = await fetch(`http://localhost:4000/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// =========================
// PATCH   /api/tasks/:id
// =========================

async function updateTaskforPatch(id, task) {
  try {
    const response = await fetch(
      `http://localhost:4000/api/tasks/${id}/toggle`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      },
    );
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// =========================
// DELETE   /api/tasks/:id
// =========================

async function deleteTask(id) {
  try {
    const response = await fetch(`http://localhost:4000/api/tasks/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
export {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  updateTaskforPatch,
};
