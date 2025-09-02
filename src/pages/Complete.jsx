import React, { useContext } from "react";
import { DataContext } from "../context/DataProvider";
import TaskList from "../components/TaskList";

const Complete = () => {
  const { tasks } = useContext(DataContext);
  const filterTasks = tasks.filter((t) => t.status === "completed");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Completed Tasks</h1>
      <TaskList tasks={filterTasks} />
    </div>
  );
};

export default Complete;
