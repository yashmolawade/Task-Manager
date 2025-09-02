import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { Navigate, Route, Routes } from "react-router-dom";
import Alltasks from "./pages/Alltasks";
import Complete from "./pages/Complete";
import Pending from "./pages/Pending";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          <Routes>
            <Route path="/" element={<Alltasks />} />
            <Route path="/complete" element={<Complete />} />
            <Route path="/pending" element={<Pending />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
