import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div>
      <Navbar />
      <div>
        {/* All child routes will be rendered here */}
        <Outlet />
      </div>
    </div>
  );
} 

export default Layout;