import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  // ✅ Fetch user tasks
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ Add new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return alert("Enter a title");
    await api.post("/tasks", { title, description });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  // ✅ Delete a task
  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-4">
        Task Dashboard 🚀
      </h1>

      {/* Add Task Form */}
      <form
        onSubmit={addTask}
        className="bg-white p-4 rounded shadow-md mb-6 w-96"
      >
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border w-full p-2 mb-2 rounded"
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border w-full p-2 mb-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
        >
          Add Task
        </button>
      </form>

      {/* Task List */}
      <div className="w-96">
        {tasks.length === 0 ? (
          <p className="text-gray-600 text-center">No tasks yet.</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-3 mb-2 rounded shadow flex justify-between"
            >
              <div>
                <h3 className="font-semibold">{task.title}</h3>
                <p className="text-gray-600 text-sm">{task.description}</p>
              </div>
              <button
                onClick={() => deleteTask(task._id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
