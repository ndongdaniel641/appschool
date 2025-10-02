import { useState } from "react";
import "./App.scss";
import "./tailwind.css";
import React from "react";
import { Link, Outlet } from "react-router-dom";

function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <Outlet />
    </div>
  );
}

export default App;
