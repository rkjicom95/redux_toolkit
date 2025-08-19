import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { editUser } from "../features/userDetailsSlice";
import { useNavigate } from "react-router-dom";
import { showSuccess } from "../utils/toastMessage";

const Edit = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.app);
  const existingUser = users.find((user) => user.id === id);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    gmail: "",
  });

  // existingUser से data load karna
  useEffect(() => {
    if (existingUser) {
      setFormData(existingUser);
    }
  }, [existingUser]);

  // Input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated User:", formData);
    // API call
    dispatch(editUser(formData));
    // reset form
    setFormData({ name: "", age: "", gender: "", gmail: "" });
    showSuccess("User updated successfully!");
    navigate("/");
  };

  return (
    <div className="bg-gray-50 mt-20 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Edit User</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
              required
            />
          </div>

          {/* Age */}
          <div>
            <label className="block font-medium">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
              required
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block font-medium">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Gmail */}
          <div>
            <label className="block font-medium">Email</label>
            <input
              type="email"
              name="gmail"
              value={formData.gmail}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
              required
            />
          </div>
          <div className="flex justify-between w-full">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-[25%] py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-[25%] py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Edit;
