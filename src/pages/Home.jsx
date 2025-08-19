import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { getUserDetails, deleteUser } from "../features/userDetailsSlice";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // अब users की जगह filteredUsers use करेंगे
  const {
    users = [],
    filteredUsers = [],
    loading,
    error,
  } = useSelector((state) => state.app || {});

  // 👉 अगर filteredUsers खाली नहीं है तो वही दिखाओ, वरना सभी users
  const list = filteredUsers.length > 0 ? filteredUsers : users;

  useEffect(() => {
    dispatch(getUserDetails());
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="bg-gray-50 flex items-center justify-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
        {list.length > 0 ? (
          list.map((user) => (
            <motion.div
              key={user.id}
              className="bg-gradient-to-br from-indigo-100 to-purple-100 shadow-xl rounded-2xl p-6 cursor-pointer text-gray-800"
              whileHover={{ scale: 1.05, rotateY: 10, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <div className="space-y-3">
                <div className="flex gap-4">
                  <h2 className="font-semibold text-lg">Name:</h2>
                  <p className="text-lg">{user.name}</p>
                </div>
                <div className="flex gap-4">
                  <h4 className="font-semibold">Age:</h4>
                  <p>{user.age}</p>
                </div>
                <div className="flex gap-4">
                  <h4 className="font-semibold">Gender:</h4>
                  <p>{user.gender}</p>
                </div>
                <div className="flex gap-4">
                  <h4 className="font-semibold">Email:</h4>
                  <p className="truncate">{user.gmail}</p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => navigate(`/view/${user.id}`)}
                  className="px-4 py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 shadow-md transition"
                >
                  View
                </button>
                <button
                  onClick={() => navigate(`/edit/${user.id}`)}
                  className="px-4 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 shadow-md transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => dispatch(deleteUser(user.id))}
                  className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 shadow-md transition"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <h2 className="text-center text-xl font-semibold col-span-3">
            No users found
          </h2>
        )}
      </div>
    </div>
  );
};

export default Home;
