import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../context/DataProvider";

const ModalForm = ({ isOpen, onClose, initialTask }) => {
  const { addTask, updateTask } = useContext(DataContext);

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "",
    due: "",
  });

  useEffect(() => {
    if (initialTask) {
      setTask(initialTask);
    } else {
      setTask({
        title: "",
        description: "",
        status: "",
        due: "",
      });
    }
  }, [initialTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (initialTask) {
      updateTask(initialTask.id, task);
    } else {
      addTask(task);
    }
    onClose();
    setTask({
      title: "",
      description: "",
      status: "",
      due: "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {initialTask ? "Update Task" : "Add Task"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-700 mb-1">Title:</label>
            <input
              name="title"
              value={task.title}
              type="text"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Description:</label>
            <input
              name="description"
              value={task.description}
              type="text"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Status:</label>
            <select
              name="status"
              value={task.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            >
              <option value="">Select...</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Due Date:</label>
            <input
              name="due"
              value={task.due}
              type="date"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalForm;
