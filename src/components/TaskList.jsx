import React, { useState } from "react";
import TaskCard from "./TaskCard";
import { PlusCircle } from "lucide-react";
import ModalForm from "./ModalForm";

const TaskList = ({ tasks }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [view, setView] = useState("grid"); // grid or list

  const handleAddTask = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Tasks</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setView(view === "grid" ? "list" : "grid")}
            className="px-3 py-1 border rounded hover:bg-gray-100"
          >
            {view === "grid" ? "List View" : "Grid View"}
          </button>
          <button
            onClick={handleAddTask}
            className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            <PlusCircle className="w-5 h-5" /> Add Task
          </button>
        </div>
      </div>

      {isModalOpen && (
        <ModalForm
          isOpen={isModalOpen}
          initialTask={selectedTask}
          onClose={closeModal}
        />
      )}

      {tasks.length > 0 ? (
        <div
          className={
            view === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
              : "flex flex-col gap-4"
          }
        >
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onSelectTask={handleEditTask}
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 mt-4">Task List is Empty</p>
      )}
    </div>
  );
};

export default TaskList;
