import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClasses = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-blue-100 ${
      isActive ? "bg-blue-500 text-white" : "text-gray-700"
    }`;

  return (
    <nav className="w-60 bg-white shadow-md p-4 flex flex-col gap-2">
      <NavLink to="/" className={linkClasses}>
        All Tasks
      </NavLink>
      <NavLink to="/complete" className={linkClasses}>
        Completed Tasks
      </NavLink>
      <NavLink to="/pending" className={linkClasses}>
        Pending Tasks
      </NavLink>
      <NavLink to="/profile" className={linkClasses}>
        Profile
      </NavLink>
    </nav>
  );
};

export default Sidebar;
