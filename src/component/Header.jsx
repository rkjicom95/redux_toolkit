import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { searchUser } from "../features/userDetailsSlice";
const Header = () => {
  const dispatch = useDispatch();
  const [searchData, setSearchData] = useState("");
  const users = useSelector((state) => state.app.users);

  useEffect(() => {
    dispatch(searchUser(searchData));
  }, [searchData]);

  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 20px",
          background: "#1e293b",
          color: "#fff",
        }}
      >
        <div
          className="flex text-center justify-center gap-8"
          style={{ fontWeight: "bold", fontSize: "20px" }}
        >
          <h1 className="text-2xl">Logo</h1>
          <h4 className="text-lg font-normal text-center ">
            Total Post: ({users.length})
          </h4>
        </div>
        <div className="bg-white rounded text-black">
          <input
            placeholder="Search.."
            type="search"
            value={searchData}
            onChange={(e) => setSearchData(e.target.value)}
            className="px-4 py-1"
          />
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "#fff" })}
          >
            Home
          </NavLink>
          <NavLink
            to="/add"
            style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "#fff" })}
          >
            Add Post
          </NavLink>
          <NavLink
            to="/services"
            style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "#fff" })}
          >
            Services
          </NavLink>
          <NavLink
            to="/contact"
            style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "#fff" })}
          >
            Contact
          </NavLink>
        </div>
      </nav>
    </>
  );
};

export default Header;
