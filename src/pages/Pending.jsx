import React, { useContext } from "react";
import TaskList from "../components/TaskList";
import { DataContext } from "../context/DataProvider";

const Pending = () => {
  const { tasks } = useContext(DataContext);
  const filterTasks = tasks.filter((t) => t.status === "pending");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pending Tasks</h1>
      <TaskList tasks={filterTasks} />
    </div>
  );
};

export default Pending;
