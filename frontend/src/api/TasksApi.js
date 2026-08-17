// GET    /api/tasks
async function gettasks(search = "", status = "") {
  try {
    const params = new URLSearchParams();

    if (search) {
      params.append("search", search);
    }

    if (status) {
      params.append("status", status);
    }

    const response = await fetch(
      `http://localhost:5000/api/tasks?${params.toString()}`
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
// GET    /api/tasks/:id
async function gettask(id) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/tasks/${id}`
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
// POST   /api/tasks
async function createtask(task) {
  try {
    // console.log(task)
    const response = await fetch(
      "http://localhost:5000/api/tasks",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      }
    );
    // console.log(response.ok)

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();
    // console.log(data)
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
// PUT    /api/tasks/:id
async function updatetask(id, task) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/tasks/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(task),
      }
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
// PATCH    /api/tasks/:id
async function updatetaskforPatch(id, task) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/tasks/${id}/toggle`,
      {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(task),
      }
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
//DELETE /api/tasks/:id

async function deletetask(id) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/tasks/${id}`,
      {
        method: "DELETE",
      }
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
export {
  gettasks,
  gettask,
  createtask, 
  updatetask,
  deletetask,
  updatetaskforPatch
};