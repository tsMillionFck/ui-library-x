import { useState } from "react";

const PaperStack = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Buy Milk", completed: true, color: "border-gray-400" },
    { id: 2, text: "Call Mom", completed: false, color: "border-gray-800" },
    { id: 3, text: "Fix Bugs", completed: false, color: "border-red-500" },
  ]);
  const [newTask, setNewTask] = useState("");

  const handleToggle = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask,
        completed: false,
        color: "border-blue-500", // Default color for new tasks
      },
    ]);
    setNewTask("");
  };

  return (
    <div className="paper-stack">
      <div className="paper-sheet absolute inset-0"></div>
      <div className="paper-sheet absolute inset-0"></div>
      <div className="paper-sheet relative z-30 flex flex-col gap-4">
        <div className="text-xl font-bold text-gray-800 border-b-2 border-dashed border-gray-300 pb-2">
          To Do List
        </div>

        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleToggle(task.id)}
          >
            <div
              className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-colors ${
                task.color
              } ${task.completed ? "bg-gray-200" : "bg-white"}`}
            >
              {task.completed && (
                <span className="text-xs font-bold text-gray-600">✓</span>
              )}
            </div>
            <span
              className={`font-bold transition-all ${
                task.completed
                  ? "line-through text-gray-400"
                  : task.text === "Fix Bugs"
                  ? "text-red-600"
                  : "text-gray-800"
              }`}
            >
              {task.text}
            </span>
          </div>
        ))}

        <form
          onSubmit={handleAdd}
          className="mt-2 flex gap-2 border-t-2 border-dashed border-gray-200 pt-4"
        >
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add new task..."
            className="flex-1 bg-transparent border-b-2 border-gray-300 focus:border-gray-500 outline-none pb-1 font-bold text-gray-700 placeholder-gray-400 font-mono text-sm"
          />
          <button
            type="submit"
            className="text-2xl font-black text-gray-400 hover:text-gray-600 transition-colors leading-none pb-1"
          >
            +
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaperStack;
