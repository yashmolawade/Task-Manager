import React, { useContext } from "react";
import { DataContext } from "../context/DataProvider";
import TaskList from "../components/TaskList";

const Alltasks = () => {
  const { tasks } = useContext(DataContext);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Tasks</h1>
      <TaskList tasks={tasks} />
    </div>
  );
};

export default Alltasks;
