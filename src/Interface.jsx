import React from "react";
import { Link } from "react-router-dom";

function Interface() {
  return (
    <div className="inline-flex h-12 w-[300px] border border-slate-700 rounded-full mx-20 my-16 text-center py-2 backdrop-blur-md bg-black/20">

      <div className="flex-1 text-teal-400 font-semibold text-xl">
        <Link to="/home">Home</Link>
      </div>

      <div className="flex-1 text-teal-400 font-semibold">
        <Link to="/about">About</Link>
      </div>

      <div className="flex-1 text-teal-400 font-semibold">
        <Link to="/services">Services</Link>
      </div>

      <div className="flex-1 text-teal-400 font-semibold">
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
}

export default Interface;
