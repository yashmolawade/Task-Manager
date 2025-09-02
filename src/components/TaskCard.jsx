import React, { useContext } from "react";
import { DataContext } from "../context/DataProvider";

const TaskCard = ({ task, onSelectTask }) => {
  const { deleteTask } = useContext(DataContext);

  const statusColor =
    task.status === "completed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800";

  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between gap-3">
      <div>
        <h3 className="text-lg font-semibold">{task.title}</h3>
        <p className="text-gray-600">{task.description}</p>
        <p className={`inline-block px-2 py-1 mt-2 text-sm font-medium rounded ${statusColor}`}>
          {task.status}
        </p>
        <p className="text-gray-500 text-sm mt-1">Due: {task.due}</p>
      </div>

      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onSelectTask(task)}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Update
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
