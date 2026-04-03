import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

<NavLink
  to="/"
  className={({ isActive }) =>
    isActive
      ? "bg-blue-700 px-4 py-2 rounded"
      : "hover:text-gray-300"
  }
>
  Dashboard
</NavLink>

const Sidebar = () => {
  return (
    <div className="hidden md:flex flex-col items-center w-64 fixed h-full bg-blue-900 text-white">

      {/* Logo */}
      <h1 className="text-2xl font-bold mb-10 mt-6"> Finance</h1>

      {/* Navigation */}
      <nav className="flex flex-col gap-6 text-lg font-medium items-center">
        <Link
          to="/"
          className="hover:text-gray-300 transition"
        >
          Dashboard
        </Link>

        <Link
          to="/transactions"
          className="hover:text-gray-300 transition"
        >
          Transactions
        </Link>

        <Link
          to="/insights"
          className="hover:text-gray-300 transition"
        >
          Insights
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;