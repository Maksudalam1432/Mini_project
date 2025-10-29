import React, { useState, useContext } from "react";
import { datacontext } from "../Context/Usercontext";
import axios from "axios";

function Login() {
  let serverlUrl = useContext(datacontext);
  let [email, setemail] = useState("");
  let [password, setpassword] = useState("");

  const handle = async (e) => {
    e.preventDefault();

      try {
      const data = await axios.post(
        `${serverlUrl}/login`,
        { email, password },
        { withCredentials: true }
      );
      console.log("Login success:", data);
    } catch (error) {
     alert( error.response.data.message)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-[450px] text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <form className="space-y-4" onSubmit={handle}>
          <input
            value={email}
            onChange={(e) => setemail(e.target.value)}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3.5 rounded-lg bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
            required
          />
          <input
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3.5 rounded-lg bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-[120px] bg-cyan-500 text-white font-semibold py-3 ml-35 rounded-lg hover:bg-cyan-600 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-400 mt-4">
          Don’t have an account?{" "}
          <a href="/Signup" className="text-cyan-400 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
