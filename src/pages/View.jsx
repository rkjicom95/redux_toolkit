import React from "react";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const View = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // get id from URL

  const { users } = useSelector((state) => state.app);

  // find user
  const user = users.find((user) => user.id === id);
  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="mt-20 flex items-center justify-center p-6">
      <motion.div
        className="bg-gradient-to-br from-indigo-100 to-purple-100 shadow-xl rounded-2xl p-6 w-full max-w-md text-gray-800"
        whileHover={{ scale: 1.05, rotateY: 10, rotateX: 5 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <h1 className="text-2xl font-bold mb-4 text-center">User Details</h1>

        <div className="space-y-4">
          <div className="flex justify-between">
            <h2 className="font-semibold text-lg">Name:</h2>
            <p className="text-lg">{user.name}</p>
          </div>
          <div className="flex justify-between">
            <h4 className="font-semibold">Age:</h4>
            <p>{user.age}</p>
          </div>
          <div className="flex justify-between">
            <h4 className="font-semibold">Gender:</h4>
            <p>{user.gender}</p>
          </div>
          <div className="flex justify-between">
            <h4 className="font-semibold">Email:</h4>
            <p className="truncate">{user.gmail}</p>
          </div>
          <p>
            Whether you're a beginner or an experienced web developer, this
            step-by-step guide will help you master the art of JS. Join me on
            this complete web development course using the MERN stack and take
            your skills to the next level!
          </p>
        </div>

        <div className="mt-6 flex gap-3 justify-center">
          {/* <button className="px-4 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 shadow-md transition">
            Edit
          </button> */}
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 shadow-md transition"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default View;
