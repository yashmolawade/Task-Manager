import React, { useContext } from "react";
import { CircleUser } from "lucide-react";
import { DataContext } from "../context/DataProvider";

const Header = () => {
  const { user } = useContext(DataContext);

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between p-4 bg-white shadow">
      <h1 className="text-2xl font-bold">Task Manager</h1>
      <div className="flex items-center gap-3">
        {user.image ? (
          <img
            src={user.image}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-gray-300"
          />
        ) : (
          <CircleUser className="w-10 h-10 text-gray-400" />
        )}
        <span className="text-gray-700 font-medium">
          {user.name || "Guest"}
        </span>
      </div>
    </header>
  );
};

export default Header;
