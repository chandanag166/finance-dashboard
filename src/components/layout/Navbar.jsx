import { useState } from "react";

const Navbar = ({ role, setRole }) => {
  return (
    <div className="w-full h-16 bg-white shadow flex items-center justify-between px-6 sticky top-0">
      <h1 className="font-semibold text-lg">Dashboard</h1>

      <select
        className="border px-2 py-1 rounded"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default Navbar;