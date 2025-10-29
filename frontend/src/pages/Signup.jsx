import React, { useContext, useState } from "react";
import { datacontext } from "../Context/Usercontext";
import axios from "axios";

function Signup() {
  let serverlUrl = useContext(datacontext);
  let [firstname, setfirstname] = useState("");
  let [lastname, setlastname] = useState("");
  let [username, setusername] = useState("");
  let [email, setemail] = useState("");
  let [password, setpassword] = useState("");

  const handle = async (e) => {
    e.preventDefault();
    try {
      const data = await axios.post(
        `${serverlUrl}/Signup`,
        { firstname, lastname, username, email, password },
        { withCredentials: true }
      );
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-[450px] text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

        <form className="space-y-4" onSubmit={handle}>
        
          <div className="flex justify-center mb-6 relative">
            <div className="relative w-24 h-24">
              <img
                className="w-24 h-24 rounded-full object-cover"
                src="https://imgs.search.brave.com/oINf3n6fZCm1o6dtSPKpGIBpGNGMQSSjUXTHtHkCqI8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/ZHJpYmJibGUuY29t/L3VzZXJ1cGxvYWQv/MjIwMTU3NjIvZmls/ZS9zdGlsbC0yMjdh/MGFkZDdhYjNmNWRh/Mzg2ZTk3MTEzYjFm/NmYwZS5naWY_Zm9y/bWF0PXdlYnAmcmVz/aXplPTQwMHgzMDAm/dmVydGljYWw9Y2Vu/dGVy.jpeg"
                alt="Profile"
              />
              
              <div className="absolute bottom-0 right-0 bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-lg">
                +
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <input
              value={firstname}
              onChange={(e) => setfirstname(e.target.value)}
              type="text"
              placeholder="First name"
              className="w-1/2 px-4 py-2 rounded-lg bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
            />
            <input
              value={lastname}
              onChange={(e) => setlastname(e.target.value)}
              type="text"
              placeholder="Last name"
              className="w-1/2 px-4 py-2 rounded-lg bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
            />
          </div>

          <input
            value={username}
            onChange={(e) => setusername(e.target.value)}
            type="text"
            placeholder="Username"
            className="w-full px-4 py-2 rounded-lg bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          />

          <input
            value={email}
            onChange={(e) => setemail(e.target.value)}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 rounded-lg bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          />

          <input
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded-lg bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          />

          <button
            type="submit"
            className="w-[120px] bg-cyan-500 text-white font-semibold py-3 ml-35 rounded-lg hover:bg-cyan-600 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-400 mt-4">
          Already have an account?{" "}
          <a href="/Login" className="text-cyan-400 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
